// 🌸 Import Firebase Firestore
import {
  collection,
  addDoc,
  serverTimestamp,
} from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";
import { db } from "./firebase-config.js";

// 🌷 Validasi Input
function validasiInput(nim, nama, matkul, nilai) {
  if (!nim || !nama || !matkul || !nilai) {
    Swal.fire({
      title: "Peringatan!",
      text: "Semua field harus diisi!",
      icon: "warning",
      confirmButtonColor: "#136f33",
      background: "#fff0f5",
      color: "#333",
    });
    return false;
  }

  if (isNaN(nilai) || nilai < 0 || nilai > 100) {
    Swal.fire({
      title: "Nilai tidak valid!",
      text: "Nilai harus angka antara 0–100.",
      icon: "error",
      confirmButtonColor: "#136f33",
      background: "#fff0f5",
      color: "#333",
    });
    return false;
  }

  return true;
}

// 🌸 Simpan Data ke Firestore
async function simpanData() {
  const nim = document.getElementById("nim").value.trim();
  const nama = document.getElementById("nama").value.trim();
  const matkul = document.getElementById("matkul").value.trim();
  const nilai = document.getElementById("nilai").value.trim();

  if (!validasiInput(nim, nama, matkul, nilai)) return;

  try {
    await addDoc(collection(db, "mahasiswa"), {
      nim,
      nama,
      matkul,
      nilai: parseFloat(nilai),
      createdAt: serverTimestamp(),
    });

    // 🌺 Notifikasi berhasil
    Swal.fire({
      title: "Berhasil!",
      text: "Data mahasiswa berhasil disimpan!",
      icon: "success",
      confirmButtonColor: "#136f33",
      background: "#fff0f5",
      color: "#333",
      timer: 2500,
      timerProgressBar: true,
    });

    // Reset form setelah berhasil
    document.getElementById("nilaiForm").reset();
  } catch (e) {
    console.error("❌ Error menambahkan dokumen:", e);
    Swal.fire({
      title: "Gagal!",
      text: "Terjadi kesalahan saat menyimpan data.",
      icon: "error",
      confirmButtonColor: "#136f33",
      background: "#fff0f5",
      color: "#333",
    });
  }
}

// 🌺 Event Listener
document.getElementById("btnSimpan").addEventListener("click", simpanData);
