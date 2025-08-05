const app = require('./src/app');
const PORT = 3008

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta http://localhost:${PORT}`);
});