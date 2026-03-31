export const getErrorMessage = (error, fallbackMessage) => {
  return error.response?.data?.message || fallbackMessage;
};
