const crypto = require("crypto");

let accessToken = null;

function generateToken() {
    accessToken = crypto.randomBytes(16).toString("hex");
};

module.exports = { generateToken, accessToken };