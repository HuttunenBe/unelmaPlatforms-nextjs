'use client';
import Swal from 'sweetalert2';

export const Theme = {
  background: '#ffffff',
  color: '#0e2839',
  confirmButtonColor: '#2a7db1',
  cancelButtonColor: '#aaa',
  customClass: {
    popup: 'shadow-lg rounded-2xl p-6',
    title: 'font-bold text-lg text-gray-900',
    content: 'text-sm md:text-base text-gray-800',
    confirmButton: 'uppercase font-semibold py-3',
    cancelButton: 'uppercase font-semibold py-3',
  },
  buttonsStyling: true,
};

export const showSuccessMessage = (
  title: string,
  text: string,
  footer = '',
) => {
  return Swal.fire({
    icon: 'success',
    title,
    html: text,
    footer,
    ...Theme,
  });
};

export const showErrorMessage = (
  title: string,
  text: string,
  footer = '',
) => {
  return Swal.fire({
    icon: 'error',
    title,
    html: text,
    footer,
    ...Theme,
  });
};
