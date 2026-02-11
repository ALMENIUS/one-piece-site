const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");
const bcrypt = require("bcrypt");
const SALT_ROUNDS = 10;

const app = express();
const PORT = 5001;

app.use(cors());
app.use(express.json());

const usersFilePath = path.join(__dirname, "data", "users.json");
function readUsers() {
    const data = fs.readFileSync(usersFilePath);
    return JSON.parse(data);
}

function writeUsers(users) {
    fs.writeFileSync(usersFilePath, JSON.stringify(users, null, 2));
}
app.post("/api/register", async (req, res) => {
    const { name, email, password } = req.body;

    const users = readUsers();

    const existingUser = users.find(user => user.email === email);

    if (existingUser) {
        return res.status(400).json({ message: "Email already registered" });
    }
    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

    const newUser = {
        name,
        email,
        password: hashedPassword
    };

    users.push(newUser);
    writeUsers(users);
    res.status(201).json({ message: "User registered successfully" });
});

app.post("/api/login", async (req, res) => {
    const { email, password } = req.body;

    const users = readUsers();

    const user = users.find(
        user => user.email === email);

    if (!user) {
        return res.status(401).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
        return res.status(401).json({ message: "Invalid credentials" });
    }
    res.json({
        message: "Login successful",
        user: {
            name: user.name,
            email: user.email
        }
    });
});
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
