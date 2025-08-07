const express = require('express')
const router = express.Router()
const client = require('../../../connection/connectiondb')
const response = require('../../../response/response')

router.delete('/delete/:id', (req, res) => {
    const id = req.params.id;
    const id_user = req.user.id;
    const checkUser = 
        `
            SELECT group_projects.*
            FROM group_projects
            JOIN group_members ON group_projects.group_id = group_members.group_id
            WHERE group_projects.id = $1 AND group_members.id_user = $2
        `
    client.query(checkUser, [id, id_user], (err, result) => {
        if(err){
            return response (400, err, 'anda bukan grup tersebut', res)
        }

        const deleteQuery = 'DELETE FROM group_projects WHERE id = $1'
        client.query(deleteQuery, [id], (err, deleteResult) => {
            if(err){
                return response (400, err, 'gagal menghapus data group', res)
            }
            return response (200, deleteResult, 'berhasil menghapus data group', res)
        })
    })
})

module.exports = router;