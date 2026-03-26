const express = require('express');
const app = express();

app.use(express.json());

// Data
let users = [
    { id: 1, name: "Shivani", email: "shivani@gmail.com" },
    { id: 2, name: "Ravi", email: "ravi@gmail.com" }
];

// Test route
app.get('/', (req, res) => {
    res.send("API is working 🚀");
});

// GET all users
app.get('/users', (req, res) => {
    res.json(users);
});

// GET user by id
app.get('/users/:id', (req, res) => {
    const user = users.find(u => u.id == req.params.id);

    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }

    res.json(user);
});

// POST create user
app.post('/users', (req, res) => {
    const { name, email } = req.body;
   
    const newUser = {
        id: users.length + 1,
        name,
        email
    };

    users.push(newUser);

    res.status(201).json(newUser);
});

// PUT update user
app.put('/users/:id', (req, res) => {
    const user = users.find(u => u.id == req.params.id);

    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }

    const { name, email } = req.body;

    user.name = name || user.name;
    user.email = email || user.email;

    res.json(user);
});

// DELETE user
app.delete('/users/:id', (req, res) => {
    const index = users.findIndex(u => u.id == req.params.id);

    if (index === -1) {
        return res.status(404).json({ message: "User not found" });
    }

    users.splice(index, 1);

    res.json({ message: "User deleted" });
});

// ALWAYS LAST
app.listen(3000, () => {
    console.log("Server running on port 3000");
});