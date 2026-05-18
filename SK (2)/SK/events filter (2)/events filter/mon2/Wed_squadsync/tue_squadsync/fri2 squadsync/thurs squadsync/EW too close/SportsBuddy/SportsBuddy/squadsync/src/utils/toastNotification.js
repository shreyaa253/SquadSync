import { toast } from 'react-toastify';

const defaultConfig = {
  position: 'top-right',
  autoClose: 3000,
  hideProgressBar: false,
  closeOnClick: true,
  pauseOnHover: false,
  draggable: true,
  bodyClassName: 'toast-body',
};

export const showSuccessToast = (message) => {
  toast.success(message, {
    ...defaultConfig,
    className: 'sport-buddy-toast toast-success',
  });
};

export const showErrorToast = (message) => {
  toast.error(message, {
    ...defaultConfig,
    className: 'sport-buddy-toast toast-error',
  });
};

export const showInfoToast = (message) => {
  toast.info(message, {
    ...defaultConfig,
    className: 'sport-buddy-toast toast-info',
  });
};

export const showWarningToast = (message) => {
  toast.warning(message, {
    ...defaultConfig,
    className: 'sport-buddy-toast toast-warning',
  });
};

export const showToast = (message, type = 'info') => {
  switch (type) {
    case 'success':
      showSuccessToast(message);
      break;
    case 'error':
      showErrorToast(message);
      break;
    case 'warning':
      showWarningToast(message);
      break;
    case 'info':
    default:
      showInfoToast(message);
      break;
  }
};
