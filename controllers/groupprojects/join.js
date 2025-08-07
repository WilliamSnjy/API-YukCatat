const express = require('express')
const router = express.Router()
const client = require('../../connection/connectiondb')
const response = require('../../response/response')

router.post('/join', (req, res) => {
    const { join_code } = req.body;
    const  id_user = req.user.id;

    const findGroup = 'SELECT id FROM groups WHERE join_code = $1'
    client.query(findGroup, [join_code], (err, Groupresult) => {
        if(err){
            return (400, err, 'grup tidak ditemukan', res)
        }
        
        const group_id = Groupresult.rows[0].id;

        const checkMember = 'SELECT * FROM group_members WHERE group_id = $1 and id_user = $2';
        client.query(checkMember, [group_id, id_user], (err, Checkresult) => {
            if(err){
                return (400, err, 'anda sudah tergabung kedalam grup', res)
            }

            const joinGroup = 'INSERT INTO group_members (group_id, id_user) VALUES ($1, $2)'
            client.query(joinGroup, [group_id, id_user], (err, Joinresult) => {
                if(err){
                    return (400, err, 'gagal bergabung ke grup', res)
                }
                return response (200, Joinresult, 'berhasil bergabung ke grup', res)
            })
        })
    })
})

module.exports = router;