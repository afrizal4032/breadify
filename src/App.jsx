import { useState } from 'react';
import Swal from 'sweetalert2';
import { formatRupiah } from './scripts/utils';

import Header from './components/Header';
import RunningText from './components/RunningText';
import Slider from './components/Slider';
import ProductSection from './components/ProductSection';
import CartCanvas from './components/CartCanvas';
import QrisModal from './components/QrisModal';
import Footer from './components/Footer';

import { slideItems, bestSellerProducts, featuredProducts, socialLinks } from './data/content';

export default function App() {
  const [cart, setCart] = useState([]);
  const [showQrisModal, setShowQrisModal] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [showSlider, setShowSlider] = useState(true);
  const [showVideo, setShowVideo] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOption, setSortOption] = useState('default');
  const [productView, setProductView] = useState('all');

  const addToCart = (product) => {
    setCart((currentCart) => {
      const existing = currentCart.find((item) => item.id === product.id);
      if (existing) {
        return currentCart.map((item) => (item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item));
      }
      return [...currentCart, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => setCart((c) => c.filter((i) => i.id !== productId));

  const handleCheckout = () => {
    if (cart.length === 0) return;
    setShowQrisModal(true);
  };

  const totalPrice = cart.reduce((s, i) => s + i.price * i.quantity, 0);
  const totalQuantity = cart.reduce((s, i) => s + i.quantity, 0);

  const completePayment = () => {
    setShowQrisModal(false);
    setIsCartOpen(false);
    setCart([]);
    Swal.fire({
      icon: 'success',
      title: 'Pembayaran Berhasil',
      html: `<p>Pembayaran Anda telah selesai.</p><p>Total: <strong>${formatRupiah(totalPrice)}</strong></p>`,
      confirmButtonText: 'OK',
      background: '#fff9f1',
      iconColor: '#ba6c35',
    });
  };

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);

  const applyProductFilters = (products) => {
    const normalizedSearch = searchTerm.trim().toLowerCase();
    const filtered = products.filter((product) => {
      if (!normalizedSearch) return true;
      return [product.name, product.description].some((field) => field.toLowerCase().includes(normalizedSearch));
    });

    if (sortOption === 'low-high') {
      return filtered.slice().sort((a, b) => a.price - b.price);
    }
    if (sortOption === 'high-low') {
      return filtered.slice().sort((a, b) => b.price - a.price);
    }
    return filtered;
  };

  const filteredBestSellerProducts = applyProductFilters(bestSellerProducts);
  const filteredFeaturedProducts = applyProductFilters(featuredProducts);
  const showBestSeller = productView !== 'featured';
  const showFeatured = productView !== 'best-seller';

  return (
    <div className="app">
      <Header onOpenCart={openCart} cartCount={totalQuantity} />

      <RunningText text="Pengumuman: Dapatkan diskon 20% untuk pembelian 3 produk terlaris — Kunjungi toko kami atau pesan online sekarang!" />

      <section className="display-controls container my-4">
        <div className="control-group">
          <label>
            <input type="checkbox" checked={showSlider} onChange={() => setShowSlider((v) => !v)} />
            Tampilkan Slide
          </label>
          <label>
            <input type="checkbox" checked={showVideo} onChange={() => setShowVideo((v) => !v)} />
            Tampilkan Video
          </label>
        </div>
        <div className="product-controls control-group">
          <input
            className="search-input"
            type="search"
            placeholder="Cari produk, roti, atau pastry..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <select className="sort-select" value={sortOption} onChange={(e) => setSortOption(e.target.value)}>
            <option value="default">Urutkan: Default</option>
            <option value="low-high">Harga Rendah ke Tinggi</option>
            <option value="high-low">Harga Tinggi ke Rendah</option>
          </select>
          <select className="view-select" value={productView} onChange={(e) => setProductView(e.target.value)}>
            <option value="all">Semua Produk</option>
            <option value="best-seller">Hanya Terlaris</option>
            <option value="featured">Hanya Unggulan</option>
          </select>
        </div>
      </section>

      <main className="main-grid container my-5">
        <div className="row g-4">
          <div className="col-12">
            {showSlider && <Slider items={slideItems} />}

            {showVideo && (
              <section className="video-section mt-4" id="video">
                <div className="section-heading">
                  <h2>Video 30 Detik</h2>
                  <p>Video singkat tentang roti dan pilihan produk unggulan.</p>
                </div>
                <div className="video-box">
                  <video
                    title="Breadify Video"
                    src="/videos/promo.mp4"
                    controls
                    autoPlay
                    muted
                    style={{
                      width: '100%',
                      height: 'auto',
                      borderRadius: '1rem',
                      backgroundColor: '#000'
                    }}
                  />
                  <p className="video-note">Video ini direkomendasikan untuk durasi pendek dan tampilan elegan.</p>
                </div>
              </section>
            )}

            {showBestSeller && (
              <ProductSection sectionId="best-seller" title="Produk Terlaris" products={filteredBestSellerProducts} onAdd={addToCart} />
            )}

            {showFeatured && (
              <ProductSection sectionId="featured" title="Produk Unggulan" products={filteredFeaturedProducts} onAdd={addToCart} />
            )}

            <section className="transaction-section mt-4" id="transaction">
              <div className="section-heading">
                <h2>Cara Bertransaksi</h2>
                <p>Masukkan produk ke keranjang terlebih dahulu, lalu buka keranjang dan pilih Checkout dengan QRIS.</p>
              </div>
              <div className="transaction-grid">
                <div className="transaction-card">
                  <h3>1. Pilih Produk</h3>
                  <p>Tambahkan produk favorit Anda ke keranjang sebelum melakukan pembayaran.</p>
                </div>
                <div className="transaction-card">
                  <h3>2. Buka Keranjang</h3>
                  <p>Klik tombol Keranjang di menu untuk melihat daftar produk dan total harga.</p>
                </div>
                <div className="transaction-card">
                  <h3>3. Checkout QRIS</h3>
                  <p>Pilih Checkout dengan QRIS, lalu scan kode untuk menyelesaikan pembayaran.</p>
                </div>
                <div className="transaction-card">
                  <h3>4. Selesaikan Pesanan</h3>
                  <p>Setelah pembayaran berhasil, pesanan Anda akan dikosongkan dan notifikasi muncul.</p>
                </div>
              </div>
            </section>

            <section className="map-section mt-4" id="map">
              <div className="section-heading">
                <h2>Lokasi Breadify</h2>
                <p>Temukan kami di peta, kunjungi toko, atau gunakan petunjuk arah online.</p>
              </div>
              <div className="map-frame">
                <iframe
                  title="Breadify Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126915.45021868377!2d106.7086472382365!3d-6.225817147001073!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f57e5f01f8f1%3A0xa2b098b7b5917f39!2sJakarta%2C%20Indonesia!5e0!3m2!1sid!2sus!4v1710000000000"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </section>
          </div>
        </div>
      </main>

      <CartCanvas open={isCartOpen} onClose={closeCart} cart={cart} onRemove={removeFromCart} onCheckout={handleCheckout} />
      <QrisModal show={showQrisModal} total={totalPrice} onClose={() => setShowQrisModal(false)} onComplete={completePayment} />

      <section className="social-section">
        <div className="social-inner container">
          <h4>Follow Kami</h4>
          <div className="social-links">
            {socialLinks.map((link) => (
              <a key={link.name} href={link.url} target="_blank" rel="noreferrer">
                {link.name}: {link.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
