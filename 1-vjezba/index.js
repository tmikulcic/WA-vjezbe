const express = require('express');

const app = express();
const PORT = 3000;

const users = [
    { id: 1, ime: 'James', prezime: 'Wilson' },
    { id: 2, ime: 'Emily', prezime: 'Taylor' },
    { id: 3, ime: 'Oliver', prezime: 'Brown' }
];

app.get('/', (req, res) => {
    res.sendFile(__dirname + '/public/index.html');
});

app.get('/about', (req, res) => {
    res.sendFile(__dirname + '/public/about.html');
});

app.get('/users', (req, res) => {
    res.json(users);
});

app.listen(PORT, () => {
    console.log(`Server je pokrenut na http://localhost:${PORT}`);
});
