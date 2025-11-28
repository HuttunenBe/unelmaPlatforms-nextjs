'use client';
import Swal from 'sweetalert2';

const Theme = {
  background: '#ffffff',
  color: '#0e2839',
  confirmButtonColor: '#2a7db1',
  cancelButtonColor: '#aaa',
  customClass: {
    popup: 'shadow-lg',
    title: 'font-bold text-lg text-white',
    content: 'text-sm md:text-base text-white',
    confirmButton: 'uppercase font-semibold w-20 py-3',
    cancelButton: 'uppercase font-semibold w-20 py-3',
  },
  buttonsStyling: true,
};

export const showSuccessMessage = (title: string, text = '', footer = '') => {
  return Swal.fire({
    icon: 'success',
    title,
    text,
    footer,
    ...Theme,
  });
};

export const showErrorMessage = (title: string, text = '') => {
  return Swal.fire({
    icon: 'error',
    title,
    text,
    ...Theme,
  });
};
