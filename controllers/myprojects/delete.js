const express = require('express')
const router = express.Router()
const client = require('../../connection/connectiondb')
const response = require('../../response/response')

router.delete('/delete/:id', (req, res) => {
    const id_user = req.user.id
    const {id} = req.params;
    const sql = 'DELETE FROM projects WHERE id_project = $1 AND id_user = $2'
    const values = [id, id_user]
    client.query(sql, values, (err, result) => {
        if(err){
            return response (400, err, 'gagal menghapus data')
        }
        return response (200, result, 'berhasil menghapus data', res)
    })
})

module.exports = router;