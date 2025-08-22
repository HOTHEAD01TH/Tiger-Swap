// src/Modal.tsx
import React from 'react';
import './modal.css'; // Import the CSS file for styling


const Modal = ({ isOpen, closeModal, children }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay text-center bg-black text-white" onClick={closeModal}>
      <div className="modal-content flex bg-black text-white" onClick={e => e.stopPropagation()}>
        {/* <button className="modal-close" onClick={closeModal}>×</button> */}
        {children}
      </div>
    </div>
  );
};

export default Modal;
