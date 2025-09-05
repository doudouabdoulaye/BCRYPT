import express from "express";
import { sequelize, User } from "./models/Index.js";

const app = express();
app.use(express.json());

// Route d'inscription
app.post("/register", async (req, res) => {
  try {
    const user = await User.create(req.body);
    res.json(user);
  } catch (err) {
    res.status(400).json({ error: err.errors[0].message });
  }
});

// Route de login
app.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ where: { email } });

  if (!user) return res.status(404).json({ error: "Utilisateur introuvable" });

  const isValid = await user.validPassword(password);
  if (!isValid) return res.status(401).json({ error: "Mot de passe incorrect" });

  res.json({ message: "Connexion réussie !" });
});

// Démarrage
sequelize.sync().then(() => {
  app.listen(3000, () => console.log("Serveur sur http://localhost:3000"));
});
