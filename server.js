const express = require('express')
const bodyParser = require('body-parser')
const cors = require('cors')

const mahasiswaRoutes = require('./routes/mahasiswaRoute')
const dosenRoutes = require('./routes/dosenRoute')
const matakuliahRoutes = require('./routes/matakuliahRoute')
const kuliahRoutes = require('./routes/kuliahRoute')

const app = express()
app.use(bodyParser.json())
app.use(cors())

// Routes
app.use('/api/mahasiswa', mahasiswaRoutes)
app.use('/api/dosen', dosenRoutes)
app.use('/api/matakuliah', matakuliahRoutes)
app.use('/api/kuliah', kuliahRoutes)

const PORT = 3000
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`)
})
