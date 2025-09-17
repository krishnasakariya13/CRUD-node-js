const sendResponse = require("../utils/response");
function errorhandler(err, req, res, next) {
    console.error("internal error:", err);

    const statusCode = err.statusCode || 500;
    const message = err.message || "internal server error";
    return sendResponse(res, statusCode, false, message);
}

module.exports = errorhandler;