const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

app.use(cors());           // allows requests from React
app.use(express.json());   // allows JSON bodies
app.use('/images', express.static('images'));

const crew = require('./data/crew.json');

app.get('/api/crew', (req, res) => {
    res.json(crew);
});
app.get('/api/crew/:id', (req, res) => {
    const id = Number(req.params.id);
    const member = crew.find(c => c.id === id);

    if (!member) {
        return res.status(404).json({ message: "Crew member not found" });
    }

    res.json(member);
});

app.listen(PORT, () => {
    console.log(`API running on http://localhost:${PORT}`);
});
