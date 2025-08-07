const express = require('express')
const router = express.Router()
const client = require('../../connection/connectiondb')
const response = require('../../response/response')

router.get('/user', (req, res) => {
    const id = req.user.id;
    const sql = 'SELECT * FROM users WHERE id = $1'
    const values = [id]
    client.query(sql, values, (err, result) => {
        if(err){
            return response (400, err, 'get data user error', res)
        }
        return response (200, result, 'get data user success', res)
    })
})

router.get('/data', (req, res) => {
    const id = req.user.id
    const sql = 'SELECT * FROM projects WHERE id_user = $1'
    const values = [id]
    client.query(sql,values, (err, result) => {
        if(err) {
            return response (400, err, 'get data error', res)
        } 
        return response (200, result, 'get data', res)
    })
})

router.get('/data/:id', (req, res) => {
    const id_user = req.user.id
    const { id } = req.params
    const sql = 'SELECT * FROM projects WHERE id_project = $1 AND id_user =$2'
    client.query(sql, [id, id_user], (err, result) => {
        if(result.rowCount == 0){
            return response (400, err, 'data tidak ditemukan', res)
        }
        return response (200, result, 'data berhasil ditemukan', res)
    })
})

module.exports = router;