const express = require('express');
const app = express();
const port = 3000;

/* DESC: Load static files */
app.use(express.static('public'));

/* DESC: Listen on all interfaces (required for proxying) */
/* NOTE: This is a requirement set out by the Hosting.com article */
/* https://kb.hosting.com/docs/how-to-deploy-a-nodejs-application-on-enhance */
app.listen(port, '0.0.0.0', () => {
  console.log(`App running on port ${port}`);
});