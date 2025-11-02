// backend/server.js
const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());

//koneksi ke database MySQL
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "testya"
});

db.connect((err) => {
    if (err) throw err;
        console.log ("Database connected!");
    });

    //========================= ROUTES ========================
    // Get all users
    app.get("/users", (req, res) => {
        db.query("SELECT * FROM users", (err, results) => {
            if (err) throw err;
            res.json(results);
        });
    });

    // Add a new user
    app.post("/users", (req, res) => {
        const { name, email } = req.body;
        db.query("INSERT INTO users (name, email) VALUES (?, ?)", [name, email], (err, results) => {
            if (err) throw err;
            res.send({ message: "user added!" });
        }  );
    });

    // Update a user
    app.put("/users/:id", (req, res) => {
        const { id } = req.params;  
        const { name, email } = req.body;
        db.query("UPDATE users SET name = ?, email = ? WHERE id = ?", [name, email, id], (err) => {
            if (err) throw err;
            res.send({ message: "user updated!" });
        });
    });

    // Delete a user
    app.delete("/users/:id", (req, res) => {
        const { id } = req.params;  
        db.query("DELETE FROM users WHERE id = ?", [id], (err) => {
            if (err) throw err;
            res.send({ message: "user deleted!" });
        });
    });

    // ======================== START SERVER ========================

    app.listen(5000, () => console.log("server running on http://localhost:5000"));