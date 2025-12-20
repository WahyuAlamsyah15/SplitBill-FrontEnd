// src/lib/utils.js

export const formatRupiah = (n) => {
  if (isNaN(n) || n === null) {
    return 'Rp0'; // Handle non-numeric or null values
  }
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(n);
};

// Other utility functions can be added here
