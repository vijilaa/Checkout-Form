import React, { useState, useEffect } from 'react';
import FormField from './Components/FormField';
import Modal from './Components/Modal';
import { validate } from './Components/Validation';
import './App.css';

const App = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    phone: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
  });

  const [errors, setErrors] = useState({});
  const [isFormValid, setIsFormValid] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const noErrors = Object.values(errors).every((error) => error === '');
    const allFieldsFilled = Object.values(formData).every((value) => value !== '');
    setIsFormValid(noErrors && allFieldsFilled);
  }, [formData, errors]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));


    const error = validate(name, value);
    setErrors((prevErrors) => ({
      ...prevErrors,
      [name]: error,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isFormValid) {
      setIsModalOpen(true);
    }
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setFormData({
      name: '',
      email: '',
      address: '',
      phone: '',
      cardNumber: '',
      expiryDate: '',
      cvv: '',
    });
  };

  return (
    <div className="app-container">
      <h1>Checkout Form</h1>
      <form onSubmit={handleSubmit} noValidate>
        <FormField
          label="Name"
          id="name"
          type="text"
          value={formData.name}
          onChange={handleChange}
          error={errors.name}
        />
        <FormField
          label="Email"
          id="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          error={errors.email}
        />
        <FormField
          label="Address"
          id="address"
          type="text"
          value={formData.address}
          onChange={handleChange}
          error={errors.address}
        />
        <FormField
          label="Phone Number"
          id="phone"
          type="tel"
          value={formData.phone}
          onChange={handleChange}
          error={errors.phone}
        />

        <fieldset>
          <legend>Card Details</legend>
          <FormField
            label="Card Number (16 digits)"
            id="cardNumber"
            type="text"
            value={formData.cardNumber}
            onChange={handleChange}
            error={errors.cardNumber}
          />
          <div className="card-details-row">
            <FormField
              label="Expiry Date (MM/YY)"
              id="expiryDate"
              type="text"
              value={formData.expiryDate}
              onChange={handleChange}
              error={errors.expiryDate}
            />
            <FormField
              label="CVV (3 digits)"
              id="cvv"
              type="text"
              value={formData.cvv}
              onChange={handleChange}
              error={errors.cvv}
            />
          </div>
        </fieldset>

        <button type="submit" disabled={!isFormValid}>
          Submit Payment
        </button>
      </form>
      <Modal isOpen={isModalOpen} onClose={closeModal} data={formData} />
    </div>
  );
};

export default App;