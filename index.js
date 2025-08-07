require('dotenv').config()
const express = require('express')
const authenticateToken = require('./middleware/middleware')
const cors = require('cors')
const app = express()
const port = 3001

// import route
const registerRoute = require('./auth/register')
const loginRoute = require('./auth/login')
const getData = require('./controllers/myprojects/get')
const addData = require('./controllers/myprojects/add')
const editData = require('./controllers/myprojects/edit')
const deleteData = require('./controllers/myprojects/delete')
const createGroup = require('./controllers/groupprojects/create')
const joinGroup = require('./controllers/groupprojects/join')
const groupGetData = require('./controllers/groupprojects/CRUD/get')
const groupAddData = require('./controllers/groupprojects/CRUD/add')
const groupEditData = require('./controllers/groupprojects/CRUD/edit')
const groupDeleteData = require('./controllers/groupprojects/CRUD/delete')

app.use(express.json());
app.use(cors({
  origin: 'http://localhost:3000',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}))

// Auth
app.use('/', registerRoute);
app.use('/', loginRoute);

// Join Create Group
app.use('/group', authenticateToken, createGroup)
app.use('/group', authenticateToken, joinGroup)

// CRUD MyProject
app.use('/', authenticateToken, getData)
app.use('/data',authenticateToken, addData)
app.use('/data',authenticateToken, editData)
app.use('/data',authenticateToken, deleteData)

// CRUD GrouProject
app.use('/group', authenticateToken, groupGetData ,groupAddData, groupEditData, groupDeleteData)

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});