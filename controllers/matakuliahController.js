const db = require('../db');

exports.getAll = (req, res) => {
  db.query("SELECT * FROM MataKuliah", (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
};

exports.create = (req, res) => {
  const { KodeMatkul, NamaMatkul, SKS, Semester } = req.body;
  db.query("INSERT INTO MataKuliah VALUES (?, ?, ?, ?)", [KodeMatkul, NamaMatkul, SKS, Semester], err => {
    if (err) return res.status(500).send(err);
    res.send("✅ Mata Kuliah added!");
  });
};

exports.update = (req, res) => {
  const { id } = req.params;
  const { NamaMatkul, SKS, Semester } = req.body;
  db.query("UPDATE MataKuliah SET NamaMatkul=?, SKS=?, Semester=? WHERE KodeMatkul=?", [NamaMatkul, SKS, Semester, id], err => {
    if (err) return res.status(500).send(err);
    res.send("✅ Mata Kuliah updated!");
  });
};

exports.delete = (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM MataKuliah WHERE KodeMatkul=?", [id], err => {
    if (err) return res.status(500).send(err);
    res.send("🗑️ Mata Kuliah deleted!");
  });
};
