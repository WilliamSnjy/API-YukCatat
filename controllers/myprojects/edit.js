const express = require('express')
const router = express.Router()
const client = require('../../connection/connectiondb')
const response = require('../../response/response')

router.put('/edit/:id', (req, res) => {
    const id_user = req.user.id
    const {id} = req.params;
    const {project_name, project_description, projeect_milestone, project_priority} = req.body;
    const sql = "UPDATE projects SET project_name = $1, project_description = $2, projeect_milestone = $3, project_priority = $4 WHERE id_project = $5 AND id_user = $6 RETURNING *"
    const values = [project_name, project_description, projeect_milestone, project_priority, id, id_user]
    client.query(sql, values, (err, result) => {
        if(err){
            return response (400, err, 'gagal mengedit data', res)
        }
        return response (200, result, 'berhasil mengedit data', res)
    })
})

router.put('/edit/:id/done', (req, res) => {
    const id_user = req.user.id
    const {id} = req.params;
    const sql = "UPDATE projects SET is_done = NOT is_done WHERE id_project = $1 AND id_user = $2 RETURNING *"
    const values = [id, id_user]
    client.query(sql, values, (err, result) => {
        if(err){
            return response (400, err, 'gagal mengubah status', res)
        }
        return response (200, result, 'berhasil mengubah status', res)
    })
})

module.exports = router;