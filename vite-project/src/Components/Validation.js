export const validate = (name, value) => {
  let error = '';

  switch (name) {
    case 'name':
      if (value.length < 2) {
        error = 'Name must be at least 2 characters long.';
      }
      break;
    case 'email':
      if (!/\S+@\S+\.\S+/.test(value)) {
        error = 'Invalid email format.';
      }
      break;
    case 'address':
      if (value.length < 10) {
        error = 'Address must be at least 10 characters long.';
      }
      break;
    case 'phone':
      if (!/^\d{10}$/.test(value)) {
        error = 'Phone number must be exactly 10 digits.';
      }
      break;
    case 'cardNumber':
      if (!/^\d{16}$/.test(value)) {
        error = 'Card number must be exactly 16 digits.';
      }
      break;
    case 'expiryDate':
      if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(value)) {
        error = 'Expiry date must be in MM/YY format.';
      } else {
        const [month, year] = value.split('/');
        const expiry = new Date(`20${year}`, month - 1);
        const now = new Date();
        now.setHours(0, 0, 0, 0);
        if (expiry < now) {
          error = 'Expiry date must be in the future.';
        }
      }
      break;
    case 'cvv':
      if (!/^\d{3}$/.test(value)) {
        error = 'CVV must be exactly 3 digits.';
      }
      break;
    default:
      break;
  }

  return error;
};