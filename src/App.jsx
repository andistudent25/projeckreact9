import { useMemo, useState } from "react";
import Header from "./components/Header/Header";
import FilterKategori from "./components/FilterKategori/FilterKategori";
import DaftarProduk from "./components/DaftarProduk/DaftarProduk";
import { dataProduk, daftarKategori } from "./data/produk";

function App() {
  const [kategoriAktif, setKategoriAktif] = useState("Semua");
  const [keyword, setKeyword] = useState("");

  // useMemo: hitung ulang hanya saat kategori/keyword berubah
  const produkTampil = useMemo(() => {
    const kw = keyword.trim().toLowerCase();
    return dataProduk.filter((p) => {
      const cocokKategori =
        kategoriAktif === "Semua" || p.kategori === kategoriAktif;
      const cocokKeyword = !kw || p.nama.toLowerCase().includes(kw);
      return cocokKategori && cocokKeyword;
    });
  }, [kategoriAktif, keyword]);

  const resetFilter = () => {
    setKategoriAktif("Semua");
    setKeyword("");
  };

  return (
    <>
      <Header
        title="Katalog Toko M9"
        subtitle="Proyek React + Vite — responsif & dinamis"
        jumlahProduk={produkTampil.length}
      />

      <main className="container">
        <FilterKategori
          kategori={daftarKategori}
          kategoriAktif={kategoriAktif}
          keyword={keyword}
          onPilihKategori={setKategoriAktif}
          onCari={setKeyword}
        />

        <DaftarProduk produk={produkTampil} onReset={resetFilter} />
      </main>
    </>
  );
}

export default App;
