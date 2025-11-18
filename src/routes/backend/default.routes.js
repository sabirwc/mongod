const express = require('express');
const { create, view, update, details, changeStatus, destroy } = require('../../controllers/backend/default.controllers');


const router = express.Router();

module.exports = server  => {
    router.post('/create',create);

    router.post('/view', view);

    router.post('/details', update);

    router.post('/update', details);

    router.post('/change_status', changeStatus);

    router.post('/destroy', destroy);

    
   server.use('/api/backend/default',router)
}
