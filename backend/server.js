
const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "password",
  database: "oxygen"
});

db.connect();

app.post("/api/job", (req, res) => {
  const { role, name, location, type, amount } = req.body;
  db.query(
    "INSERT INTO jobs(role,name,location,type,amount) VALUES (?,?,?,?,?)",
    [role, name, location, type, amount || null],
    () => res.send({ status: "ok" })
  );
});

app.listen(5000, () => console.log("Server running on 5000"));
