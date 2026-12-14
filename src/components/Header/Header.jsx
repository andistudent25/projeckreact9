import "./Header.css";

function Header({ title, subtitle, jumlahProduk }) {
  return (
    <header className="header">
      <div className="header__inner container">
        <div className="header__brand">
          <div className="header__logo" aria-hidden="true">M9</div>
          <div className="header__text">
            <h1 className="header__title">{title}</h1>
            <p className="header__subtitle">{subtitle}</p>
          </div>
        </div>

        <div className="header__badge" title="Jumlah produk tampil">
          {jumlahProduk} produk
        </div>
      </div>
    </header>
  );
}

export default Header;
