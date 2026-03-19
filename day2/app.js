const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.status(200).send("Hello");
});

const server = app.listen(3000);

module.exports = server;