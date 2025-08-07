const express = require('express')
const router = express.Router()
const client = require('../connection/connectiondb')
const response = require('../response/response')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const secretKey = process.env.JWT_SECRET

router.post('/login', (req, res) => {
    const { username, password } = req.body;
    const query = 'SELECT * FROM users WHERE username = $1'

    client.query(query, [username], (err, result) => {
        if(err){
            return response (500, err, 'Login failed', res)
        }

        const user = result.rows[0];
        if(!user){
            return response (401, err, 'User not found', res)
        }

        bcrypt.compare(password, user.password, (err, isMatch) => {
            if(err){
                return response (500, err, 'Server error', res)
            }

            if(!isMatch) {
                return response (401, err, "Invalid password", res)
            }

            const load = { id: user.id, username: user.username};
            const token = jwt.sign(load, secretKey, {expiresIn: '1h'});

            return response (200, {token}, 'Login berhasil', res)
        })
    })
})

module.exports = router;