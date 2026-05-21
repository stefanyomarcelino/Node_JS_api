// CRIAÇÃO DE API 🖥️


//importar a dependencia e importação do mysql2
import mysql from "mysql2/promise"; 



// criar um POOL para conectar o SQL 
const pool  = mysql.createPool({
    host: "localhost", //pode usar "127.0.0.1" maquina local
    port: 3306, //porta do sql
    user: "root", //user do SQL
    password: "", //senha caso tiver
    database: "bd_livrariaonline", //nome do banco 
    waitForConnections: true, //boas praticas
    connectionLimit: 10, //boas praticas
    queueLimit: 0, //boas praticas
});



//exportação POOL.js
export default pool
