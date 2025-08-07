const express = require('express')
const router = express.Router()
const client = require('../../../connection/connectiondb')
const response = require('../../../response/response')

router.get('/data', (req, res) => {
    const id_user = req.user.id
    const query = `
        SELECT groups.id, groups.name, groups.join_code
        FROM groups
        JOIN group_members ON groups.id = group_members.group_id
        WHERE group_members.id_user = $1
    `;
    client.query(query, [id_user], (err, result) => {
        if(err){
            return response (400, err, 'gagal mengambil data group',res)
        }
        return response (200, result, 'berhasil mengambil data group', res)
    })
})

router.get('/detail/:id', (req, res) => {
    const group_id = req.params.id;
    const id_user = req.user.id;
    const query = 
    `
        SELECT group_projects.*
        FROM group_projects
        JOIN group_members ON group_projects.group_id = group_members.group_id
        WHERE group_projects.group_id = $1 AND group_members.id_user = $2
    `
    client.query(query, [group_id, id_user], (err, result) => {
        if(err){
            return response (400, err, 'gagal mengambil detail data', res)
        }
        return response (200, result, 'berhasil mengambil detail data group', res)
    })
})

router.get('/user/:id', (req, res) => {
    const group_id = req.params.id;
    const query = 
    `
        SELECT users.*
        FROM users
        JOIN group_members ON users.id = group_members.id_user
        WHERE group_members.group_id = $1
    `
    client.query(query, [group_id], (err, result) => {
        if(err){
            return response (400, err, 'gagal mengambil data users', res)
        }
        return response (200, result, 'berhasil mengambil data users', res)
    })
})

router.get('/project/:id', (req, res) => {
    const id_user = req.user.id;
    const project_id = req.params.id;

    const query = `
        SELECT gp.*
        FROM group_projects gp
        JOIN group_members gm ON gp.group_id = gm.group_id
        WHERE gp.id = $1 AND gm.id_user = $2
    `;

    client.query(query, [project_id, id_user], (err, result) => {
        if (err) {
            return response(500, err, 'gagal mengambil detail data', res);
        }

        if (result.rows.length === 0) {
            return response(404, null, 'anda bukan anggota grup ini', res);
        }

        return response(200, result.rows[0], 'berhasil mengambil detail to-do list', res);
    });
});



module.exports = router;