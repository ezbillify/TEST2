const successResponse = (res, statusCode, message, data) => {
  return res.status(statusCode).json({
    success: true,
    message,
    ...(data !== undefined ? { data } : {})
  });
};

const errorResponse = (res, statusCode, message, data) => {
  return res.status(statusCode).json({
    success: false,
    message,
    ...(data !== undefined ? data : {})
  });
};

module.exports = {
  errorResponse,
  successResponse
};
