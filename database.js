const sqlite3 = require('sqlite3').verbose();

// Connexion à la base de données SQLite
const db = new sqlite3.Database(
  './maBaseDeDonnees.sqlite',
  sqlite3.OPEN_READWRITE | sqlite3.OPEN_CREATE,
  (err) => {
    if (err) {
      console.error(err.message);
    } else {
      console.log('Connecté à la base de données SQLite.');

      // Création de la table avec la nouvelle structure
      db.run(`
        CREATE TABLE IF NOT EXISTS personnes (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          nom TEXT NOT NULL,
          adresse TEXT
        )
      `, (err) => {
        if (err) {
          console.error(err.message);
        } else {
          // Ajout de la colonne adresse si elle n'existe pas déjà
          db.run(`ALTER TABLE personnes ADD COLUMN adresse TEXT`, (err) => {
            // Cette erreur est normale si la colonne existe déjà
            if (err && !err.message.includes('duplicate column')) {
              console.error(err.message);
            }

            // Insertion de données initiales avec adresses
            const personnes = [
              { nom: 'Bob', adresse: 'Tunis' },
              { nom: 'Alice', adresse: 'Sfax' },
              { nom: 'Charlie', adresse: 'Sousse' }
            ];

            personnes.forEach((p) => {
              db.run(
                `INSERT INTO personnes (nom, adresse) VALUES (?, ?)`,
                [p.nom, p.adresse]
              );
            });
          });
        }
      });
    }
  }
);

module.exports = db;