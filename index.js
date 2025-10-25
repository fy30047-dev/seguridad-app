const express = require('express');
const helmet = require('helmet');

const app = express();
app.use(helmet());
app.get('/', (req, res) => res.send('Ubuntu y Docker listos para despliegue seguro'));

const PORT = 3000;
app.listen(PORT, () => console.log(`Corriendo en puerto ${PORT}`));
