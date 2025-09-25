import React from 'react';

const Modal = ({ isOpen, onClose, data }) => {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>Submission Successful!</h2>
        <p>Here is a summary of your details:</p>
        <div className="summary">
          <p><strong>Name:</strong> {data.name}</p>
          <p><strong>Email:</strong> {data.email}</p>
          <p><strong>Address:</strong> {data.address}</p>
          <p><strong>Phone Number:</strong> {data.phone}</p>
          <p>
            <strong>Card Number:</strong> **** **** **** {data.cardNumber ? data.cardNumber.slice(-4) : ''}
          </p>
          <p><strong>Expiry Date:</strong> {data.expiryDate}</p>
        </div>
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
};

export default Modal;