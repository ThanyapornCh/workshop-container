const express = require('express');
const app = express();
const VERSION = "uat-v0.0.2"

app.get('/', (req, res) => {
    res.send({message: `Hello from nodejs-api ${VERSION}`} )
})

app.get('/health', (req, res) => {
    res.send({message: `Health check passed`} )
})

app.listen(3000, () => console.log(`nodejs-api ${VERSION} on port 3000`))