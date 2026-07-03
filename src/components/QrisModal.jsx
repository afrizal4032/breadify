import React, { useState } from 'react';
import { formatRupiah } from '../scripts/utils';

export default function QrisModal({ show, total, onClose, onComplete }) {
  const [copyStatus, setCopyStatus] = useState('');

  if (!show) return null;

  const paymentText = `Pembayaran Breadify - Total: ${formatRupiah(total)}`;
  const qrData = encodeURIComponent(paymentText);
  const qrSrc = `https://api.qrserver.com/v1/create-qr-code/?size=320x320&data=${qrData}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(paymentText);
      setCopyStatus('Detail pembayaran disalin.');
      window.setTimeout(() => setCopyStatus(''), 1800);
    } catch (error) {
      setCopyStatus('Gagal menyalin, silakan coba lagi.');
      window.setTimeout(() => setCopyStatus(''), 1800);
    }
  };

  const handleOpenQr = () => {
    window.open(qrSrc, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close btn-close position-absolute top-0 end-0 m-3" onClick={onClose} aria-label="Close"></button>
        <h3>Bayar dengan QRIS</h3>
        <p>Scan QRIS berikut untuk menyelesaikan pembayaran sesuai total pembelian:</p>
        <div className="qr-card">
          <img
            className="qris-popup img-fluid"
            src={qrSrc}
            alt={`QRIS Checkout ${formatRupiah(total)}`}
            onClick={handleOpenQr}
            role="button"
            aria-label="Buka QR di tab baru"
          />
          <div className="qr-actions">
            <button type="button" className="btn btn-outline-secondary" onClick={handleCopy}>
              Salin detail pembayaran
            </button>
            <button type="button" className="btn btn-outline-primary" onClick={handleOpenQr}>
              Buka QR di tab baru
            </button>
          </div>
          {copyStatus ? <small className="copy-status">{copyStatus}</small> : null}
        </div>
        <p className="modal-note">Total pembayaran: <strong>{formatRupiah(total)}</strong></p>
        <button className="btn btn-primary" onClick={onComplete}>Selesai</button>
      </div>
    </div>
  );
}
