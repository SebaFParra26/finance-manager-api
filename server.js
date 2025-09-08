const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config(); // Carga las variables del archivo .env

// 1. Crear la aplicación Express
const app = express();

// 2. Configurar Middlewares
app.use(cors()); // Habilita CORS para todas las rutas
app.use(express.json()); // Permite que el servidor entienda JSON en las requests

// 3. Conectar a MongoDB (usando la variable de MONGODB_URI del archivo .env)
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log("✅ Conectado a MongoDB Atlas"))
  .catch((error) => console.error("❌ Error conectando a MongoDB:", error));

// 4. Definir una ruta básica para probar que el servidor funciona
app.get('/', (req, res) => {
  res.json({ message: '¡Hola Mundo! La API de Finance Manager está funcionando.' });
});

// 5. Definir el puerto donde escuchará el servidor
const PORT = process.env.PORT || 5000;

// 6. Poner el servidor a escuchar
app.listen(PORT, () => {
  console.log(`🚀 Servidor escuchando en el puerto http://localhost:${PORT}`);
});