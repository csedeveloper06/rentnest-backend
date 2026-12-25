import express from 'express';

const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('RentNest is running now!');
});

app.listen(port, () => {
  console.log(`RentNest backend app listening on port ${port}`);
});