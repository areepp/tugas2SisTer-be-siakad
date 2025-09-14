const db = require('../db');

exports.getAll = (req, res) => {
  db.query("SELECT * FROM Dosen", (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
};

exports.create = (req, res) => {
  const { NIP, Nama, Alamat } = req.body;
  db.query("INSERT INTO Dosen VALUES (?, ?, ?)", [NIP, Nama, Alamat], err => {
    if (err) return res.status(500).send(err);
    res.send("✅ Dosen added!");
  });
};

exports.update = (req, res) => {
  const { id } = req.params;
  const { Nama, Alamat } = req.body;
  db.query("UPDATE Dosen SET Nama=?, Alamat=? WHERE NIP=?", [Nama, Alamat, id], err => {
    if (err) return res.status(500).send(err);
    res.send("✅ Dosen updated!");
  });
};

exports.delete = (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM Dosen WHERE NIP=?", [id], err => {
    if (err) return res.status(500).send(err);
    res.send("🗑️ Dosen deleted!");
  });
};
