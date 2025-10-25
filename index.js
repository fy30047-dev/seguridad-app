const express = require('express');
const helmet = require('helmet');

const app = express();
app.use(helmet({
  contentSecurityPolicy: false, // Si luego sirves HTML, define una CSP específica.
  hsts: true,
  referrerPolicy: { policy: 'no-referrer' }
}));

app.get('/health', (_req, res) => res.status(200).json({status: 'ok'}));
app.get('/', (_req, res) => res.send('Despliegue seguro funcionando'));

// Puerto
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Escuchando en ${PORT}`));
const express = require('express');
const helmet = require('helmet');

const app = express();
app.use(helmet());
app.get('/', (req, res) => res.send('Ubuntu y Docker listos para despliegue seguro'));

const PORT = 3000;
app.listen(PORT, () => console.log(`Corriendo en puerto ${PORT}`));
