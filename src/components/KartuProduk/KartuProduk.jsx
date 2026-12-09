import { formatRupiah, getInisial } from "../../utils/format";
import "./KartuProduk.css";

function KartuProduk({ nama, harga, kategori, stok, unggulan }) {
  const habis = stok === 0;

  return (
    <article className={`kartu ${habis ? "kartu--habis" : ""}`}>
      <div className="kartu__media" aria-hidden="true">
        <span className="kartu__avatar">{getInisial(nama)}</span>
        {unggulan && <span className="kartu__ribbon">Unggulan</span>}
      </div>

      <div className="kartu__body">
        <div className="kartu__head">
          <h3 className="kartu__nama" title={nama}>{nama}</h3>
          <span className="kartu__badge">{kategori}</span>
        </div>

        <div className="kartu__footer">
          <p className="kartu__harga">{formatRupiah(harga)}</p>
          <span className={`kartu__stok ${habis ? "kartu__stok--habis" : ""}`}>
            {habis ? "Habis" : `Stok ${stok}`}
          </span>
        </div>
      </div>
    </article>
  );
}

export default KartuProduk;
