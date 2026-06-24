const mongoose = require('mongoose')

const invoiceSchema = new mongoose.Schema({
    txId: {
        type: String,
        required: true,
        unique: true,
    },
    user: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
    },
    phone: {
        type: String,
        required: true,
    },
    cost: {
        type: String,
        required: true,
    },
    date: {
        type: String,
        required: true,
    },
}, {
    timestamps: true,
})

module.exports = mongoose.model('Invoice', invoiceSchema)