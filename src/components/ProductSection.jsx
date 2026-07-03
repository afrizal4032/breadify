import React from 'react';

function ProductCard({ product, onAdd }) {
  return (
    <article className="product-card">
      <img src={product.image} alt={product.name} />
      <div className="product-body">
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <div className="product-footer">
          <span className="price">{product.price ? product.price : ''}</span>
          <button 
            className="btn btn-add-cart" 
            onClick={() => onAdd(product)}
            title="Tambahkan ke keranjang"
          >
            🛒 Masukkan Keranjang
          </button>
        </div>
      </div>
    </article>
  );
}

export default function ProductSection({ sectionId, title, products, onAdd }) {
  return (
    <section className="product-section" id={sectionId || title.toLowerCase().replace(/\s+/g, '-') }>
      <div className="section-heading">
        <h2>{title}</h2>
      </div>
      {products.length > 0 ? (
        <div className="product-grid">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} onAdd={onAdd} />
          ))}
        </div>
      ) : (
        <div className="no-results">Produk tidak ditemukan. Coba ubah kata kunci atau filter tampilan.</div>
      )}
    </section>
  );
}
