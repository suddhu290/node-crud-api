const express = require('express');
const app = express();

app.use(express.json());

let users = [];

app.get('/users', (req, res) => {
    res.json(users);
});

app.get('/users/:id', (req, res) => {
    const user = users.find(u => u.id === +req.params.id);

    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }

    res.json(user);
});

app.post('/users', (req, res) => {
    const { name, age } = req.body;

    if (!name || !age) {
        return res.status(400).json({ message: "Name & age required" });
    }

    const newUser = {
        id: Date.now(), // better unique id
        name,
        age
    };

    users.push(newUser);

    res.status(201).json({
        message: "User created",
        data: newUser
    });
});

app.put('/users/:id', (req, res) => {
    const user = users.find(u => u.id === +req.params.id);

    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }

    const { name, age } = req.body;

    if (name) user.name = name;
    if (age) user.age = age;

    res.json({
        message: "User updated",
        data: user
    });
});

app.delete('/users/:id', (req, res) => {
    const index = users.findIndex(u => u.id === +req.params.id);

    if (index === -1) {
        return res.status(404).json({ message: "User not found" });
    }

    const deletedUser = users.splice(index, 1);

    res.json({
        message: "User deleted",
        data: deletedUser
    });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});