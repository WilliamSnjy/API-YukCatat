const express = require('express')
const router = express.Router()
const client = require('../../connection/connectiondb')
const response = require('../../response/response')

router.post('/add', (req, res) => {
    const {project_name, project_description, projeect_milestone, project_priority} = req.body;
    const id_user = req.user.id
    const sql = 'INSERT INTO projects (project_name, project_description, projeect_milestone, project_priority, id_user) VALUES ($1, $2, $3, $4, $5) RETURNING *'
    const values = [project_name, project_description, projeect_milestone, project_priority, id_user]
    client.query(sql, values, (err, result) => {
        if(err){
            return response (400, err, 'failed insert data', res)
        }
        return response (200, result, 'success insert data', res)
    })
})

module.exports = router;