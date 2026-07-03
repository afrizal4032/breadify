import React from 'react';

export default function Header({ onOpenCart, cartCount }) {
  return (
    <header className="header-section" id="home">
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark py-3 fixed-top shadow-sm">
        <div className="container-fluid px-4 px-lg-5">
          <a className="navbar-brand fw-bold" href="#home">Breadify</a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarContent" aria-controls="navbarContent" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarContent">
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
              <li className="nav-item"><a className="nav-link" href="#best-seller">Best Seller</a></li>
              <li className="nav-item"><a className="nav-link" href="#featured">Unggulan</a></li>
              <li className="nav-item"><a className="nav-link" href="#transaction">Transaksi</a></li>
              <li className="nav-item"><a className="nav-link" href="#map">Maps</a></li>
            </ul>
            <div className="d-flex align-items-center ms-lg-3 mt-3 mt-lg-0">
              <button onClick={onOpenCart} className="btn btn-warning position-relative" type="button">
                Keranjang
                {cartCount > 0 ? <span className="cart-badge">{cartCount}</span> : null}
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="hero-inner container py-5">
        <div className="hero-copy">
          <span className="hero-badge">Toko Roti Online</span>
          <h1 className="display-5 fw-bold">Roti Segar, Pastry Premium, dan Belanja Cepat</h1>
          <p className="lead text-muted">Nikmati pilihan best seller dan produk unggulan kami. Transaksi mudah dengan QRIS.</p>
          <div className="hero-actions d-flex flex-column flex-sm-row gap-2">
            <a href="#best-seller" className="btn btn-primary btn-lg">Lihat Best Seller</a>
            <a href="#transaction" className="btn btn-outline-light btn-lg">Cara Bayar</a>
          </div>
        </div>
        <div className="hero-image rounded-4 shadow-lg" aria-label="Produk roti premium Breadify">
          <video
            className="hero-video"
            src="/videos/promo.mp4"
            autoPlay
            loop
            muted
            playsInline
            poster="/images/png/hero-image.png"
          ></video>
        </div>
      </div>
    </header>
  );
}
