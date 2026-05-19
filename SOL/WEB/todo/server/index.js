import express from 'express';
import cors from 'cors';
import pool from './database.js';

const app = express();
app.use(cors());
app.use(express.json());

app.get('/users', async (req, res) => {
    try{
        const[result] = await pool.query('SELECT * FROM users');
        res.json(result);
    } catch (error) {
        res.status(500).json({'Szerverhiba' : error});
    }
});

app.get('/users/:id', async (req, res) => {
    const {id} = req.params;
    try{
        const[result] = await pool.query('SELECT * FROM users WHERE user_id = ?', [id]);
        res.json(result);
    } catch (error) {
        res.status(500).json({'Szerverhiba' : error});
    }
});

app.post('/users', async (req, res) => {
    const {name, email, birthday} = req.body ?? {};
    if(!name || !email || !birthday) {
        return res.status(400).json({'Hiba' : 'Minden mező kitöltése kötelező'});
    }

    try{
        const[result] = await pool.query('INSERT INTO users (name, email, birthday) VALUES (?, ?, ?)', [name, email, birthday]);
        res.json(result);
    } catch (error) {
        res.status(500).json({'Szerverhiba' : error});
    }
});

app.put('/users/:id', async (req, res) => {
    const {id} = req.params;
    const {name, email, birthday} = req.body ?? {};
    if(!name || !email || !birthday) {
        return res.status(400).json({'Hiba' : 'Minden mező kitöltése kötelező'});
    }
    try{
        const[result] = await pool.query(
            'UPDATE users SET name= ?, email= ?, birthday= ? WHERE user_id = ?',
            [name, email, birthday, id]
        );
        res.json({ affectedRows: result.affectedRows });
    } catch (error) {
        res.status(500).json({'Szerverhiba' : error});
    }
});

app.delete('/users/:id', async (req, res) => {
    const {id} = req.params;
    try{
        const[result] = await pool.query('DELETE FROM users WHERE user_id = ?', [id]);
        return res.status(200).json({Törölve: result.affectedRows})
    } catch (error) {
        res.status(500).json({Szerverhiba: error});
    }
});

app.listen(3000, () => {
    console.log('Szerver fut a 3000-es porton');
});