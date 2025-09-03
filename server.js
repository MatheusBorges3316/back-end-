const express = require("express")
const sqlite3 = require("sqlite3").verbose()
const cors = require("cors")
const bcrypt = require("bcrypt")

const app = express()
const PORT = 3000

app.use(cors())
app.use(express.json())

//Criar banco sqlite3
const db = new sqlite3.Database("./database.db")

//Criar tabela usuário
db.run(`CREATE TABLE IF NOT EXISTS usuarios (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT,
    email TEXT,
    senha TEXT
)`
)

//Cadastrar usuário
app.post("/Usuarios")