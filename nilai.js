// =============================================================
// nilai.js (STARTER) - LOGIKA hitung nilai, berjalan di BROWSER
//
// LANGKAH 2:
//   Ganti setiap function di bawah dengan versi Anda dari LAB 1 (soal.js).
//   Function di bawah sengaja hanya "stub" agar halaman tetap bisa berjalan.
//
// File ini hanya berisi LOGIKA (hitung nilai). Urusan DOM ada di app.js.
// Uji di Console browser, mis.: tentukanGrade(84.9)  -> 'B'
// =============================================================

function hitungNilaiAkhir(tugas, uts, uas) {
  // TODO: salin dari Lab 1
  return 0;
}

function tentukanGrade(nilai) {
  // TODO: salin dari Lab 1
  return '?';
}

function buatRekap(daftar) {
  // TODO: salin dari Lab 1 (map + spread, tambah nilaiAkhir, grade, lulus)
  return daftar;
}

function hitungRataRata(rekap) {
  // TODO: salin dari Lab 1
  return 0;
}

function cariTertinggi(rekap) {
  // TODO: salin dari Lab 1. Tambahkan: jika rekap kosong -> return null
  return null;
}

function hitungDistribusiGrade(rekap) {
  // TODO: salin dari Lab 1
  return { A: 0, B: 0, C: 0, D: 0, E: 0 };
}

function cariMahasiswa(rekap, kataKunci) {
  // TODO: salin dari Lab 1
  return rekap;
}

// ---- Sudah jadi: validasi input mahasiswa baru (dipakai sebelum memanggil api.js) ----
// Mengembalikan array pesan error; array kosong = valid.
function validasiMahasiswa(input) {
  const errors = [];
  if (typeof input.nim !== 'string' || !/^\d{7}$/.test(input.nim)) {
    errors.push('NIM harus 7 digit angka');
  }
  if (typeof input.nama !== 'string' || input.nama.trim().length < 3) {
    errors.push('Nama minimal 3 karakter');
  }
  for (const kolom of ['tugas', 'uts', 'uas']) {
    const n = input[kolom];
    if (typeof n !== 'number' || !Number.isFinite(n) || n < 0 || n > 100) {
      errors.push(`Nilai ${kolom} harus angka 0-100`);
    }
  }
  return errors;
}

// =============================================================
// LAB 2 - nilai.js
// LOGIKA PERHITUNGAN NILAI MAHASISWA
// =============================================================

// Menghitung nilai akhir mahasiswa
function hitungNilaiAkhir(tugas, uts, uas) {
  return Number((tugas * 0.3 + uts * 0.3 + uas * 0.4).toFixed(2));
}

// Menentukan grade berdasarkan nilai akhir
function tentukanGrade(nilai) {
  if (nilai >= 85) return 'A';
  if (nilai >= 75) return 'B';
  if (nilai >= 65) return 'C';
  if (nilai >= 50) return 'D';
  return 'E';
}

// Membuat rekap nilai seluruh mahasiswa
function buatRekap(daftar) {
  return daftar.map((mahasiswa) => {
    const nilaiAkhir = hitungNilaiAkhir(
      mahasiswa.tugas,
      mahasiswa.uts,
      mahasiswa.uas
    );

    const grade = tentukanGrade(nilaiAkhir);

    return {
      ...mahasiswa,
      nilaiAkhir,
      grade,
      lulus: nilaiAkhir >= 60
    };
  });
}

// Menghitung rata-rata nilai
function hitungRataRata(rekap) {
  if (rekap.length === 0) return 0;

  const total = rekap.reduce(
    (jumlah, mahasiswa) => jumlah + mahasiswa.nilaiAkhir,
    0
  );

  return Number((total / rekap.length).toFixed(2));
}

// Mencari mahasiswa dengan nilai tertinggi
function cariTertinggi(rekap) {
  if (rekap.length === 0) return null;

  return rekap.reduce((tertinggi, mahasiswa) =>
    mahasiswa.nilaiAkhir > tertinggi.nilaiAkhir
      ? mahasiswa
      : tertinggi
  );
}

// Menghitung distribusi grade
function hitungDistribusiGrade(rekap) {
  const distribusi = {
    A: 0,
    B: 0,
    C: 0,
    D: 0,
    E: 0
  };

  for (const mahasiswa of rekap) {
    distribusi[mahasiswa.grade]++;
  }

  return distribusi;
}

// Mencari mahasiswa berdasarkan nama atau NIM
function cariMahasiswa(rekap, kataKunci) {
  const kata = String(kataKunci ?? '').trim().toLowerCase();

  if (!kata) return rekap;

  return rekap.filter((mahasiswa) =>
    mahasiswa.nama.toLowerCase().includes(kata) ||
    mahasiswa.nim.includes(kata)
  );
}

// Validasi input mahasiswa
function validasiMahasiswa(input) {
  const errors = [];

  if (typeof input.nim !== 'string' || !/^\d{7}$/.test(input.nim)) {
    errors.push('NIM harus 7 digit angka');
  }

  if (typeof input.nama !== 'string' || input.nama.trim().length < 3) {
    errors.push('Nama minimal 3 karakter');
  }

  for (const kolom of ['tugas', 'uts', 'uas']) {
    const n = input[kolom];

    if (
      typeof n !== 'number' ||
      !Number.isFinite(n) ||
      n < 0 ||
      n > 100
    ) {
      errors.push(`Nilai ${kolom} harus angka 0-100`);
    }
  }

  return errors;
}
