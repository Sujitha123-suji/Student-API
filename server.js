const express = require('express');
const studentsRouter = require('./Routes/studentRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static('public'));
app.use(express.json());

app.use('/students', studentsRouter);

app.get('/', (req, res) => {
    res.send('Welcome to the Student Management System');
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});