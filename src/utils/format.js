/** Format angka ke Rupiah, misal 45000 -> "Rp 45.000" */
export const formatRupiah = (angka) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(angka);

/** Ambil inisial nama untuk avatar */
export const getInisial = (nama) =>
  nama
    .split(" ")
    .map((k) => k[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
