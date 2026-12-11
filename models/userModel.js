let users = [];

function registerNewUser(newUser) {
    users.push(newUser);
};

function findUserByEmail(email) {
    return users.find(user => user.email === email.trim());
}

module.exports = { users, registerNewUser, findUserByEmail };  