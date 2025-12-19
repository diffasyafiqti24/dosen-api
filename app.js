const express = require('express');
const bodyParser = require('body-parser');
const dosenRoutes = require('./routes/dosen');

const app = express();
app.use(bodyParser.json());

app.use('/api/dosen', dosenRoutes);

app.listen(3000, () => {
  console.log('Server running on port 3000');
});
