import { useState } from "react";
import "./FilterKategori.css";

function FilterKategori({
  kategori,
  kategoriAktif,
  keyword,
  onPilihKategori,
  onCari,
}) {
  const [terbuka, setTerbuka] = useState(false);

  return (
    <div className="filter">
      <div className="filter__bar">
        <button
          className="filter__toggle"
          onClick={() => setTerbuka((v) => !v)}
          aria-expanded={terbuka}
        >
          <span className={`filter__chevron ${terbuka ? "is-open" : ""}`} aria-hidden="true">▾</span>
          {kategoriAktif}
        </button>

        <div className="filter__search">
          <span className="filter__search-icon" aria-hidden="true">🔍</span>
          <input
            type="search"
            placeholder="Cari produk…"
            value={keyword}
            onChange={(e) => onCari(e.target.value)}
            aria-label="Cari produk"
          />
        </div>
      </div>

      <div className={`filter__panel ${terbuka ? "is-open" : ""}`}>
        <div className="filter__chips" role="tablist" aria-label="Filter kategori">
          {kategori.map((kat) => (
            <button
              key={kat}
              role="tab"
              aria-selected={kat === kategoriAktif}
              className={`chip ${kat === kategoriAktif ? "chip--aktif" : ""}`}
              onClick={() => onPilihKategori(kat)}
            >
              {kat}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default FilterKategori;
