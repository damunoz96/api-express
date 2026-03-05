const express = require('express');
const usersRouter = require('./routes/users');

const app = express();

app.use(express.json());
app.use('/users', usersRouter);

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});

app.get("/", (req, res) => {
  res.json({ message: "API funcionando ✅" });
});