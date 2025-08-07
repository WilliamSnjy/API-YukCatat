const express = require('express')
const router = express.Router()
const client = require('../connection/connectiondb')
const response = require('../response/response')
const bcrypt = require('bcrypt')
const saltRounds = 10;

router.post('/register', (req, res) => {
    const { username, password } = req.body;
    const checkUsername = 'SELECT username FROM users WHERE username = $1'
    client.query(checkUsername, [username], (err, result) => {
        if (result.rows.length > 0) return response (400, result, 'Username sudah digunakan', res)
        
            bcrypt.hash(password, saltRounds, (err, hash) => {
            if(err){
                return response(400, err, 'Gagal encrypt passowrd', res)
            }

            const query = 'INSERT INTO users (username, password) VALUES ($1, $2) RETURNING *'
            client.query(query, [username, hash], (err, result) => {
                if(err){
                    return response (400, err, 'Registrasi gagal', res)
                }
                return response (200, result, 'Registrasi berhasil', res)
            })
        })
    })
})

module.exports = router;