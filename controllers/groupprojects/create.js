const express = require('express')
const router = express.Router()
const client = require('../../connection/connectiondb')
const response = require('../../response/response')

const generateJoinCode = (length = 6) => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let code = '';
    for (let i = 0; i < length; i++){
        code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
}

router.post('/create', (req, res) => {
    const { name } = req.body;
    const join_code = generateJoinCode();
    const sql = 'INSERT INTO groups (name, join_code) VALUES ($1, $2) RETURNING *';
    const values = [name, join_code]
    client.query(sql, values, (err, result) => {
        if(err){
            return response (400, err, 'gagal membuat grup', res)
        }
        return response (200, result, 'berhasil membuat grup', res)
    })
})

module.exports = router;