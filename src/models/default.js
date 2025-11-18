const mongoose = require('mongoose');
//const { update } = require('../controllers/backend/default.controllers');
//const { Schema } = mongoose;

const defaultSchema = new mongoose.Schema({
    name: {
        type: String,
        default: '',
        // enum:['men','women'],
        require: [true, 'Name is required'],
        match:/^[a-zA-Z ]{2,15}$/,
        validate: {
            validator: async function (v) {
                const user = await this.constructor.findOne({name: v});
                return !user;
            },
            message:props => 'specified username is already in use.'
        }
        //min: [2, 'Minimum value must be greater than 2'],
       // max: [15, 'Maximum value must be less than 15'],

    },
    status: {
        type: Boolean,
        default: true
    },
    order: {
        type: Number,
        min: [5, 'Minimum value must be greater than 5'],
        max: [1000, 'Maximum value must be less than 1000'],
        default: 0
    },
    created_at: {
        type: Date,
        default: Date.now
    },
    updated_at: {
        type: Date,
        default: Date.now
    },
    deleted_at: {
        type: Date,
        default: ''
    },
});

const defaultModal = mongoose.model('defaults', defaultSchema);

module.exports = defaultModal;