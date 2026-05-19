import mysql from 'mysql2/promise';

const pool = mysql.createPool({
    user: 'root',
    password: '',
    server: 'localhost',
    database: 'todo'
});

export default pool;