import KartuProduk from "../KartuProduk/KartuProduk";
import EmptyState from "../EmptyState/EmptyState";
import "./DaftarProduk.css";

function DaftarProduk({ produk, onReset }) {
  if (produk.length === 0) {
    return (
      <EmptyState
        judul="Produk tidak ditemukan"
        pesan="Coba ubah kata kunci pencarian atau pilih kategori lain."
        onReset={onReset}
      />
    );
  }

  return (
    <div className="daftar">
      {produk.map((item, index) => (
        <div
          key={item.id}
          className="daftar__item"
          style={{ animationDelay: `${Math.min(index * 40, 320)}ms` }}
        >
          <KartuProduk
            nama={item.nama}
            harga={item.harga}
            kategori={item.kategori}
            stok={item.stok}
            unggulan={item.unggulan}
          />
        </div>
      ))}
    </div>
  );
}

export default DaftarProduk;
