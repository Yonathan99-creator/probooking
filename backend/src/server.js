require('dotenv').config(); // Añade esto al inicio
const app = require('./app');
const { PORT } = require('./config');

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`Database user: ${process.env.DB_USER}`); // Para verificar que carga las variables
});