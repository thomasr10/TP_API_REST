const express = require('express');
const app = express();
const hostname = '127.0.0.1';
const port = process.env.PORT || 3000;
app.use(express.json());


app.listen(port, () => {
  console.log(`Example app listening at http://${hostname}:${port}`);
});