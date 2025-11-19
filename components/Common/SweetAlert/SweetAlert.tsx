import Swal from 'sweetalert2';

const Theme = {
  background: '#ffffffff',
    color: '#333',
    confirmButtonColor: '#3085d6',
    cancelButtonColor: '#aaa'
};

export const showSuccessMessage = (title: string, text = '', footer = '') => {
  return Swal.fire({
    icon: 'success',
    title,
    text,
    footer,
    ...Theme,
  });
}; // currently on contact form and add to cart

export const showErrorMessage = (title: string, text = '') => {
  return Swal.fire({
    icon: 'error',
    title,
    text,
    ...Theme,
  });
}; // currently on contact form and add to cart


//Do we need this: 

/*export const showWarningConfirm = async (title: string, text = "") => {
  return Swal.fire({
    icon: "warning",
    title,
    text,
    showCancelButton: true,
    confirmButtonText: "Yes",
    cancelButtonText: "Cancel",
    ...Theme,
  });
};*/
