const express = require('express');
const app = express();
const VERSION = "uat-v0.0.1"

app.get('/', (req, res) => {
    res.send({message: `Hello from nodejs-api ${VERSION}`} )
})

app.listen(3000, () => console.log(`nodejs-api ${VERSION} on port 3000`))