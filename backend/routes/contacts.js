const express = require('express');
const Contact = require('../models/Contact');
const router = express.Router();

//Get All Contacts
router.get('/', async(req, res) => {
    try{
        const contacts = await Contact.find();
        res.json(contacts)
    } catch(error){
        res.status(500).json({message : error.message})
    }
});

//POST Create new Contact
router.post('/', async(req, res) => {
    const contact = new Contact({
        name: req.body.name,
        email: req.body.email,
        age: req.body.age,
        phone: req.body.phone,
        address: req.body.address,
        city: req.body.city,
        zipCode: req.body.zipCode,
    })

    try{
        const newContact = await contact.save();
        res.status(201).json(newContact)
    }catch(error){
        res.status(400).json({message: error.message})
    }
})

module.exports = router