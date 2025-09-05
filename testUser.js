import { User, sequelize } from "./models/index.js";

const run = async () => {
  try {
    await sequelize.sync({ force: true }); //  recrée la base

    //  Cas correct
    const u1 = await User.create({
      username: "Fariss",
      email: "mahamatalichaibou7@gmail.com",
      password: "123456",
    });
    console.log(" Utilisateur créé :", u1.toJSON());

    //  Cas email déjà utilisé
    try {
      await User.create({
        username: "Clone",
        email: "fariss@example.com", // doublon
        password: "abcdef",
      });
    } catch (err) {
      console.error(" Email déjà utilisé :", err.errors[0].message);
    }

    //  Cas email mal formé
    try {
      await User.create({
        username: "Invalid",
        email: "pas-un-email", // mauvais format
        password: "abcdef",
      });
    } catch (err) {
      console.error(" Email invalide :", err.errors[0].message);
    }

    //  Vérification du mot de passe
    const isValid = await u1.validPassword("123456");
    console.log(" Mot de passe correct ?", isValid);

  } catch (err) {
    console.error("Erreur générale :", err);
  } finally {
    await sequelize.close();
  }
};

run();
