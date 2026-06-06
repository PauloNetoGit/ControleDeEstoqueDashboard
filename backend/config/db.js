const mysql = require("mysql2")

const connection = mysql.createConnection({
    host: "host.docker.internal", //"localhost",
    user: "root",
    password: "534547",
    database: "estoque_db",
    allowPublicKeyRetrieval: true, // Resolve o erro "Public Key Retrieval is not allowed"
    ssl: false                     // Garanta que não vai exigir SSL localmente
});

module.exports = connection;

