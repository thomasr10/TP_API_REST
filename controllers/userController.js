const { registerNewUser, findUserByEmail } = require("../models/userModel");
const { generateToken } = require("../utils/generateToken");

function register(req, res) {
    
    const { email, password } = req.body;

    const user = findUserByEmail(email);

    if (user) {
        return res.status(409).json({ message: "Cette adresse mail est déjà utilisée" });
    }
    
    const newUser = {
        id: crypto.randomUUID(),
        email: email.trim(),
        password: password.trim(),
    };

    registerNewUser(newUser);

    return res.status(201).json(newUser);
}

function login(req, res) {
    const { email, password } = req.body;

    const user = findUserByEmail(email);

    if (!user) {
        return res.status(400).json({ message: "Utilisateur introuvable" });
    }

    if (user.password !== password.trim()) {
        return res.status(400).json({ message: "Mot de passe invalide" });
    }

    const token = generateToken();
    
    return res.status(200).json({ message: "Connexion réussie", token });
}

module.exports = { register, login };