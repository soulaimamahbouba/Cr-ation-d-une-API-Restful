const express = require('express');
const swaggerUi = require('swagger-ui-express');
const YAML = require('yamljs');
const db = require('./database');

const app = express();
const PORT = 3000;

app.use(express.json());

/* =========================
   SWAGGER CONFIGURATION
========================= */

const swaggerDocument = YAML.load('./openapi.yaml');
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

/* =========================
   ROUTES API
========================= */

// Route d'accueil
app.get('/', (req, res) => {
  res.json("Registre de personnes ! Choisissez le bon routage !");
});

// GET ALL
app.get('/personnes', (req, res) => {
  db.all("SELECT * FROM personnes", [], (err, rows) => {
    if (err) {
      res.status(400).json({ error: err.message });
      return;
    }
    res.json({
      message: "success",
      data: rows
    });
  });
});

// GET BY ID
app.get('/personnes/:id', (req, res) => {
  const id = req.params.id;

  db.get("SELECT * FROM personnes WHERE id = ?", [id], (err, row) => {
    if (err) {
      res.status(400).json({ error: err.message });
      return;
    }
    res.json({
      message: "success",
      data: row
    });
  });
});

// POST
app.post('/personnes', (req, res) => {
  const { nom, adresse } = req.body;

  if (!nom) {
    return res.status(400).json({ error: "Le nom est obligatoire" });
  }

  db.run(
    `INSERT INTO personnes (nom, adresse) VALUES (?, ?)`,
    [nom, adresse],
    function (err) {
      if (err) {
        res.status(400).json({ error: err.message });
        return;
      }
      res.json({
        message: "success",
        data: { id: this.lastID }
      });
    }
  );
});

// PUT
app.put('/personnes/:id', (req, res) => {
  const id = req.params.id;
  const { nom, adresse } = req.body;

  db.run(
    `UPDATE personnes SET nom = ?, adresse = ? WHERE id = ?`,
    [nom, adresse, id],
    function (err) {
      if (err) {
        res.status(400).json({ error: err.message });
        return;
      }
      res.json({
        message: "updated"
      });
    }
  );
});

// DELETE
app.delete('/personnes/:id', (req, res) => {
  const id = req.params.id;

  db.run(`DELETE FROM personnes WHERE id = ?`, [id], function (err) {
    if (err) {
      res.status(400).json({ error: err.message });
      return;
    }
    res.json({
      message: "deleted"
    });
  });
});

/* =========================
   START SERVER
========================= */

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`Swagger docs available at http://localhost:${PORT}/api-docs`);
});