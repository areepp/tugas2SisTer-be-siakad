const db = require('../db')

exports.getAll = (req, res) => {
  db.query('SELECT * FROM Kuliah', (err, results) => {
    if (err) return res.status(500).send(err)
    res.json(results)
  })
}

exports.create = (req, res) => {
  const { NIM, NIP, KodeMatkul, Nilai } = req.body
  db.query(
    'INSERT INTO Kuliah (NIM, NIP, KodeMatkul, Nilai) VALUES (?, ?, ?, ?)',
    [NIM, NIP, KodeMatkul, Nilai],
    (err) => {
      if (err) return res.status(500).send(err)
      res.send('✅ Kuliah added!')
    },
  )
}

exports.update = (req, res) => {
  const { NIM, NIP, KodeMatkul } = req.body
  const { Nilai } = req.body
  db.query(
    'UPDATE Kuliah SET Nilai=? WHERE NIM=? AND NIP=? AND KodeMatkul=?',
    [Nilai, NIM, NIP, KodeMatkul],
    (err) => {
      if (err) return res.status(500).send(err)
      res.send('✅ Kuliah updated!')
    },
  )
}

exports.delete = (req, res) => {
  const { NIM, NIP, KodeMatkul } = req.body
  db.query(
    'DELETE FROM Kuliah WHERE NIM=? AND NIP=? AND KodeMatkul=?',
    [NIM, NIP, KodeMatkul],
    (err) => {
      if (err) return res.status(500).send(err)
      res.send('🗑️ Kuliah deleted!')
    },
  )
}
