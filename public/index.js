const express = require('express');

const app = express();

app.get('/api/best-framework', (req, res) => {
res.send('React');
});

app.listen(4000, () => {
    console.log('listening on port 4000');
})

