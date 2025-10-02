const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    fullName: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    age: {
        type: Number,
        required: true,
    },
    contact: {
        type: String,
        required: true,
    },
    address: {
        type: String,
        required: true,
    },
    city: {
        type: String,
        required: true,
    },
    zipCode: {
        type: String,
        required: true,
    },
    occupation: {
        type: String,
        required: true,
    },
    accessLevel: {
        type: String,
        enum: ['admin', 'manager', 'user'],
        default: 'user',
        required: true,
    },


    isActive: {
        type: Boolean,
        default: true,
    }
},{
    timestamps: true,
})

module.exports = mongoose.model('User',userSchema)