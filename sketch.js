// Tugas 1 - Komputer Grafik (SIF509)
// Transformasi Objek 2D Interaktif dengan p5.js
// Objek: Pesawat Sederhana (kombinasi persegi panjang dan segitiga)

let posX = 400;        // Posisi horizontal (Translasi X)
let posY = 250;        // Posisi vertikal (Translasi Y)
let sudutRotasi = 0;   // Sudut rotasi dalam radian
let skala = 1.0;       // Faktor skala (Scaling)
let mirrorX = 1;       // Refleksi horizontal: 1 = normal, -1 = cermin sumbu Y
let shearSudut = 0;    // Sudut kemiringan (Shear X) dalam radian

function setup() {
  const cnv = createCanvas(800, 500);
  cnv.parent("canvas-holder");
}

function draw() {
  background(240, 245, 249);

  // Gambar grid dan sumbu bantu (tidak ikut tertransformasi)
  gambarGridDanSumbu();

  // Isolasi transformasi pesawat agar tidak memengaruhi objek lain / HUD
  push();
  translate(posX, posY);           // 1. Translasi (W, A, S, D)
  rotate(sudutRotasi);             // 2. Rotasi (R)
  scale(skala * mirrorX, skala);   // 3. Scaling (+ / -) dan 4. Mirror Horizontal (X)
  shearX(shearSudut);              // 5. Shear (H)

  gambarPesawat();
  pop();

  // Panel informasi nilai transformasi saat ini
  gambarInfoHUD();
}

function gambarPesawat() {
  stroke(15, 23, 42);
  strokeWeight(1.5);

  // Sayap atas (segitiga)
  fill(2, 132, 199);
  triangle(-10, -14, 25, -14, -22, -64);

  // Sayap bawah (segitiga)
  fill(2, 132, 199);
  triangle(-10, 14, 25, 14, -22, 64);

  // Ekor atas (segitiga)
  fill(15, 118, 110);
  triangle(-65, -14, -40, -14, -76, -42);

  // Ekor bawah (segitiga)
  fill(15, 118, 110);
  triangle(-65, 14, -40, 14, -76, 42);

  // Badan pesawat (persegi panjang)
  fill(30, 64, 175);
  rect(-65, -14, 110, 28);

  // Moncong depan pesawat (segitiga)
  fill(249, 115, 22);
  triangle(45, -14, 45, 14, 90, 0);

  // Kaca kokpit (persegi panjang kecil)
  fill(186, 230, 253);
  rect(16, -8, 22, 16);

  // Titik pusat transformasi
  noStroke();
  fill(255, 255, 255, 220);
  circle(0, 0, 6);
}

function gambarGridDanSumbu() {
  // Grid tipis setiap 50 piksel
  stroke(226, 232, 240);
  strokeWeight(1);
  for (let x = 0; x <= width; x += 50) {
    line(x, 0, x, height);
  }
  for (let y = 0; y <= height; y += 50) {
    line(0, y, width, y);
  }

  // Sumbu tengah putus-putus sebagai acuan visual
  push();
  stroke(148, 163, 184);
  drawingContext.setLineDash([6, 6]);
  line(width / 2, 0, width / 2, height);
  line(0, height / 2, width, height / 2);
  pop();
}

function gambarInfoHUD() {
  push();
  // Teks petunjuk tombol di bagian atas canvas
  fill(15, 23, 42);
  noStroke();
  textFont("Segoe UI, sans-serif");
  textSize(14);
  textAlign(LEFT, TOP);
  text(
    "W/A/S/D: Translasi | R: Rotasi | +/-: Scaling | X: Mirror | H: Shear | Space: Reset",
    16,
    14
  );

  // Kotak info nilai transformasi saat ini
  fill(15, 23, 42, 210);
  rect(14, 42, 240, 116, 8);

  fill(248, 250, 252);
  textFont("Consolas, monospace");
  textSize(12);

  const derajatRotasi = Math.round(degrees(sudutRotasi)) % 360;
  const derajatShear = Math.round(degrees(shearSudut));
  const statusMirror = mirrorX === 1 ? "Normal" : "Cermin (Horizontal)";

  text(`Translasi : (${posX}, ${posY})`, 26, 54);
  text(`Rotasi    : ${derajatRotasi}°`, 26, 74);
  text(`Scaling   : ${skala.toFixed(1)}x`, 26, 94);
  text(`Mirror X  : ${statusMirror}`, 26, 114);
  text(`Shear X   : ${derajatShear}°`, 26, 134);
  pop();
}

function keyPressed() {
  const k = key.toLowerCase();

  // Translasi: W, A, S, D
  if (k === "w") posY -= 15;
  if (k === "s") posY += 15;
  if (k === "a") posX -= 15;
  if (k === "d") posX += 15;

  // Rotasi: R (putar 15 derajat searah jarum jam)
  if (k === "r") {
    sudutRotasi += PI / 12;
  }

  // Scaling: + (atau = tanpa Shift) dan -
  if (key === "+" || key === "=") {
    skala = min(3.0, skala + 0.1);
  }
  if (key === "-" || key === "_") {
    skala = max(0.2, skala - 0.1);
  }

  // Mirror horizontal: X (pencerminan terhadap sumbu Y)
  if (k === "x") {
    mirrorX *= -1;
  }

  // Shear (kemiringan): H (bertambah 10 derajat; kembali ke 0 setelah 60 derajat)
  if (k === "h") {
    shearSudut += PI / 18;
    if (shearSudut > PI / 3 + 0.001) {
      shearSudut = 0;
    }
  }

  // Reset semua transformasi: tombol Spasi
  if (key === " ") {
    posX = 400;
    posY = 250;
    sudutRotasi = 0;
    skala = 1.0;
    mirrorX = 1;
    shearSudut = 0;
    return false;
  }
}
