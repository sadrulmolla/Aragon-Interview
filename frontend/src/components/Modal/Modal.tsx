import React from 'react';

type ModalProps = {
  title?: string;
  children: React.ReactNode;
  onClose: () => void;
};

export default function Modal({ title, children, onClose }: ModalProps) {
  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.45)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 9999,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: 480,
          maxWidth: '95%',
          background: '#fff',
          borderRadius: 8,
          padding: 20,
          boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
        }}
      >
        {title && <h3 style={{ margin: '0 0 12px 0' }}>{title}</h3>}
        {children}
        <div style={{ marginTop: 12, textAlign: 'right' }}>
          <button onClick={onClose} style={{ cursor: 'pointer' }}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}