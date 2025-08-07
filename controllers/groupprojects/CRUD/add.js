const express = require('express')
const router = express.Router()
const client = require('../../../connection/connectiondb')
const response = require('../../../response/response')

router.post('/add', (req, res) => {
    const {group_id, project_name, project_description, project_milestone, project_priority} = req.body;
    const id_user = req.user.id;
    const checkMember = 'SELECT * FROM group_members WHERE id_user = $1 AND group_id = $2';
    client.query(checkMember, [id_user, group_id], (err, checkResult) => {
        if(err){
            return response (400, err, 'anda belum tergabung dengan grup', res)
        }

        const insertData = 'INSERT INTO group_projects (group_id, project_name, project_description, project_milestone, project_priority) VALUES ($1, $2, $3, $4, $5)';
        const valuesInsert = [group_id, project_name, project_description, project_milestone, project_priority];
        client.query(insertData, valuesInsert, (err, insertResult) => {
            if(err){
                return response (400, err, 'gagal memasukkan data group', res)
            }
            return response (200, insertResult, 'berhasil memasukkan data group', res)
        })
    })
})

module.exports = router;