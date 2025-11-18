const express = require('express');

const bodyParser = require('body-parser');
const cors = require('cors');

const mongoose = require('mongoose');


const server = express();  //executable Function

//parse request of content-type - application/json
server.use(express.json());

//parse request of content-type - application/x-www-form-urlencoded
server.use(express.urlencoded({ extended: true }));

server.use(bodyParser.json());

server.use(cors());

server.get('/', (request, response) => {
  response.send('<h1>Server is working fine!</h1>');
});

//website url


//application url


//backend url
require('./src/routes/backend/default.routes')(server);




server.listen(5000, () => {
  mongoose.connect('mongodb://127.0.0.1:27017/monsta_online')
  .then(() => console.log('Connected!'));
  //.catch((error) => {
    //console.log(error)
  //})

console.log('Server is working fine!')
})