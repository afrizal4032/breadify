import React from 'react';
import { formatRupiah } from '../scripts/utils';

export default function CartCanvas({ open, onClose, cart, onRemove, onCheckout }) {
  const totalQuantity = cart.reduce((s, i) => s + i.quantity, 0);
  const totalPrice = cart.reduce((s, i) => s + i.price * i.quantity, 0);

  return (
    <div className={open ? 'cart-overlay open' : 'cart-overlay'} onClick={onClose}>
      <aside className={open ? 'cart-canvas open' : 'cart-canvas'} onClick={(e) => e.stopPropagation()}>
        <div className="cart-header">
          <h5>Keranjang Anda</h5>
          <button className="btn-close" type="button" aria-label="Tutup" onClick={onClose}></button>
        </div>
        <div className="cart-body">
          {cart.length === 0 ? (
            <p className="text-muted">Keranjang masih kosong.</p>
          ) : (
            <ul className="list-group mb-3">
              {cart.map((item) => (
                <li key={item.id} className="list-group-item d-flex justify-content-between align-items-start">
                  <div>
                    <div className="fw-bold">{item.name}</div>
                    <small className="text-muted">{item.quantity} x {formatRupiah(item.price)}</small>
                  </div>
                  <div className="text-end">
                    <div>{formatRupiah(item.price * item.quantity)}</div>
                    <button className="btn btn-sm btn-outline-danger mt-2" onClick={() => onRemove(item.id)}>Hapus</button>
                  </div>
                </li>
              ))}
            </ul>
          )}

          <div className="bg-light rounded-3 p-3 mb-3">
            <p className="mb-2">Total Item: <strong>{totalQuantity}</strong></p>
            <p className="mb-0">Total Harga: <strong>{formatRupiah(totalPrice)}</strong></p>
          </div>
          <button className="btn btn-warning w-100" disabled={cart.length === 0} onClick={onCheckout}>Checkout dengan QRIS</button>
        </div>
      </aside>
    </div>
  );
}
