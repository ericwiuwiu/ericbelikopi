const form = document.getElementById("formpesanan");

form.addEventListener("submit", function (e) {
  e.preventDefault(); // mencegah reload halaman

  // Ambil data
  const nama = document.getElementById("nama").value;
  const pesanan = document.getElementById("pesanan").value;
  const wa = document.getElementById("wa").value;
  const alamat = document.getElementById("alamat").value;

  // Validasi sederhana
  if (nama === "" || pesanan === "" || wa === "" || alamat === "") {
    alert("Harap isi semua data!");
    return;
  }

  // Contoh aksi sukses
  alert("Pesanan berhasil dikirim!\nTerima kasih, " + nama);

  // Kosongkan form
  form.reset();
});
