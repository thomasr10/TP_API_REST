const crypto = require("crypto");

let accessToken = null;

function generateToken() {
    const token = crypto.randomBytes(16).toString("hex");
    accessToken = token;
    return token;
};

module.exports = { generateToken, get accessToken() {
    return accessToken;
} };