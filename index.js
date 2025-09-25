//import json server
const JSONServer = require('json-server')

//create server for running json file-acts like rest api
const todoServer = JSONServer.create()
//import 'db.json'
const router = JSONServer.router("db.json")
//create middleware to control request response cycle
const middleware = JSONServer.defaults()
//define port to run the app
const PORT = 3000 || process.env.PORT
//use middleware json server
todoServer.use(middleware)
//define routes for client request
todoServer.use(router)

//run server for client request
todoServer.listen(PORT,()=>{
    console.log(`todoServer started at port :${PORT} and waiting for client request!!!`);
    
})