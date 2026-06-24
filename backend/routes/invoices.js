const express = require('express')
const Invoice = require('../models/Invoice')
const router = express.Router()

// get all invoices

router.get('/',async (req, res) =>{
    try{
        const invoices = await Invoice.find();
        res.json(invoices);
    }catch(error){
        res.status(500).json({ message: 'Server error while fetching invoices', error: error.message })
    }
})

//get invoice by id
router.get('/:id', async(req, res) => {
    try{
        const invoice = await Invoice.findById(req.params.id)
        if(!invoice){
            return res.status(404).json({ message: 'Invoice not found' })
        }
        res.json(invoice)
    }catch(error){
        res.status(500).json({ message: error.message })
    }
})

//create invoice
router.post('/', async(req, res) => {
    try{
        const invoice = new Invoice({
            txId: req.body.txId,
            user: req.body.user,
            email: req.body.email,
            phone: req.body.phone,
            cost: req.body.cost,
            date: req.body.date
        })
        const newInvoice = await invoice.save()
        res.status(201).json(newInvoice)
    }catch(error){
        res.status(400).json({ message: 'Error creating invoice', error: error.message })
    }
})

//update invoice
router.patch('/:id', async(req, res) => {
    try{
        const invoice = await Invoice.findById(req.params.id)
        if(!invoice){
            return res.status(404).json({message: "Invoice not found"})
        }
        Object.keys(req.body).forEach(key => {invoice[key] = req.body[key]})
        const updated = await invoice.save()
        res.json(updated)
    }catch(error){
        res.status(400).json({ message: 'Error updating invoice', error: error.message })
    }
})

router.delete('/:id', async (req, res) => {
    try {
        const invoice = await Invoice.findById(req.params.id)
        if (!invoice) return res.status(404).json({ message: 'Invoice not found' })
        await Invoice.findByIdAndDelete(req.params.id)
        res.json({ message: 'Invoice deleted successfully' })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
})

module.exports = router