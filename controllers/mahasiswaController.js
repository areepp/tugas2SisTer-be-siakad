const db = require('../db');

exports.getAll = (req, res) => {
  db.query("SELECT * FROM Mhs", (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
};

exports.create = (req, res) => {
  const { NIM, Nama, Alamat } = req.body;
  db.query("INSERT INTO Mhs VALUES (?, ?, ?)", [NIM, Nama, Alamat], err => {
    if (err) return res.status(500).send(err);
    res.send("✅ Mahasiswa added!");
  });
};

exports.update = (req, res) => {
  const { id } = req.params;
  const { Nama, Alamat } = req.body;
  db.query("UPDATE Mhs SET Nama=?, Alamat=? WHERE NIM=?", [Nama, Alamat, id], err => {
    if (err) return res.status(500).send(err);
    res.send("✅ Mahasiswa updated!");
  });
};

exports.delete = (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM Mhs WHERE NIM=?", [id], err => {
    if (err) return res.status(500).send(err);
    res.send("🗑️ Mahasiswa deleted!");
  });
};
