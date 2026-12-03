require('dotenv').config() 
const express = require('express')
const mongoose = require('mongoose')

const app = express()
const PORT = process.env.PORT || 3000

if (!process.env.JWT_SECRET) {
  console.error('Falta JWT_SECRET en el archivo .env')
  process.exit(1)
}

app.use(express.json())

app.use('/productos', require('./routes/productoRoutes'))
app.use('/auth', require('./routes/authRoutes'))

app.use((error, req, res, next) => {
  if (error.type === 'entity.parse.failed') {
    return res.status(400).json({ mensaje: 'JSON invalido' })
  }
  next(error)
})

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('Conectado a MongoDB')
    app.listen(PORT, () => console.log(`Servidor escuchando en http://localhost:${PORT}`))
  })
  .catch((error) => {
    console.error('Error al conectar a MongoDB:', error.message)
    process.exit(1)
  })
