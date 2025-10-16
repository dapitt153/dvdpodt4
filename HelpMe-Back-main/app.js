const express = require('express');
const app = express();
const port = 3000;

const routes = require('./routes');

app.use(express.json())

app.use(routes);

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});

// npm init -y
// npm install express
// npm install prisma
// npm install @prisma/client
// npx prisma init
// buat file app.js
// tulis kode diatas