const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    name: { 
        type: String, 
        required: true 
    },
    email: { 
        type: String, 
        required: true, 
        unique: true 
    },
    password: { 
        type: String, 
        required: true 
    }
}, { timestamps: true }); // timestamps mule automatically 'createdAt' ani 'updatedAt' date save hote

module.exports = mongoose.model('User', UserSchema);