const express = require('express')
const router = express.Router()
const client = require('../../../connection/connectiondb')
const response = require('../../../response/response')

router.put('/edit/:id', (req, res) => {
    const id_user = req.user.id;
    const { id } = req.params;
    const { project_name, project_description, project_milestone, project_priority } = req.body;

    const getProjectQuery = 'SELECT group_id FROM group_projects WHERE id = $1';
    client.query(getProjectQuery, [id], (err, result) => {
        if (err || result.rows.length === 0) {
            return response(404, err || 'Project tidak ditemukan', 'Gagal menemukan project', res);
        }

        const group_id = result.rows[0].group_id;

        const checkMember = 'SELECT * FROM group_members WHERE id_user = $1 AND group_id = $2';
        client.query(checkMember, [id_user, group_id], (err2, checkResult) => {
            if (err2 || checkResult.rows.length === 0) {
                return response(403, err2 || 'Anda tidak tergabung di grup ini', 'Akses ditolak', res);
            }

            const updateQuery = `
                UPDATE group_projects
                SET project_name = $1, project_description = $2, project_milestone = $3, project_priority = $4
                WHERE id = $5 RETURNING *
            `;

            const values = [project_name, project_description, project_milestone, project_priority, id];

            client.query(updateQuery, values, (err3, updateResult) => {
                if (err3) {
                    return response(400, err3, 'Gagal mengedit project', res);
                }
                return response(200, updateResult.rows[0], 'Berhasil mengedit project', res);
            });
        });
    });
});

router.put('/edit/:id/done', (req, res) => {
    const id_user = req.user.id
    const { id } = req.params
    
    const getProjectQuery = 'SELECT group_id FROM group_projects WHERE id = $1';
    client.query(getProjectQuery, [id], (err, projectResult) => {
        if(err){
            return response (400, err, 'projek tidak ditemukan', res)
        }

        const group_id = projectResult.rows[0].group_id;

        const checkUser = 'SELECT * FROM group_members WHERE id_user = $1 AND group_id = $2'
        client.query(checkUser, [id_user, group_id], (err, req) => {
            if(err){
                return response (400, err, 'anda tidak tergabung di dalam grup ini', res)
            }

            const updateDone = 'UPDATE group_projects SET is_done = NOT is_done WHERE id = $1'
            client.query(updateDone, [id], (err, updateResult) => {
                if(err){
                    return response (400, err, 'gagal menandai selesai', res)
                }
                return response (200, updateResult, 'berhasil menandai selesai', res)
            })
        })
    })
})

module.exports = router;