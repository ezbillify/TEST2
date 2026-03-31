const { errorResponse } = require("../utils/apiResponse");

const notFound = (req, res) => {
  return errorResponse(res, 404, "Route not found");
};

module.exports = notFound;
