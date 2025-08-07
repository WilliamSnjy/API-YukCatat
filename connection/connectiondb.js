const { Client } = require('pg')

const client = new Client({
    host:'localhost',
    user:'postgres',
    port:5432,
    password:'admin123',
    database:'todo-list-next'
})

client.connect();

module.exports = client;