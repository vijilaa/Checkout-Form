import React from 'react';

const FormField = ({ label, id, type, value, onChange, error }) => {
  return (
    <div className="form-field">
      <label htmlFor={id}>{label}</label>
      <input
        type={type}
        id={id}
        name={id}
        value={value}
        onChange={onChange}
        className={error ? 'error-input' : ''}
      />
      {error && <span className="error-message">{error}</span>}
    </div>
  );
};

export default FormField;