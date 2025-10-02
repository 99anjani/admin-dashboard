const express = require('express')
const User = require('../models/User')
const router = express.Router()

//get all users
router.get('/', async (req, res) => {
    try{
        const users = await User.find();
        res.json(users);
    }catch(error){
        res.status(500).json({
            message: 'Server error while fetching users',
            error: error.message
        });
    }
})

//get user by ID
router.get('/:id', async (req, res) => {
    try{
        const user = await User.findById(req.params.id);
        if(!user){
            return res.status(404).json({message: 'User Not Found'})
        }
        res.json(user)
    }catch(error){
        res.status(500).json({ message: error.message });
    }
}
)

//create new user
router.post('/',async(req,res) => {
    try{
        const user = new User({
            fullName: req.body.fullName,
            email: req.body.email,
            age: req.body.age,
            contact: req.body.contact,
            address: req.body.address,
            city: req.body.city,
            occupation: req.body.occupation,
            zipCode: req.body.zipCode,
            accessLevel: req.body.accessLevel || 'user',
        })
        const newUser = await user.save();
        res.status(201).json(newUser);
    }catch(error){
        res.status(400).json({
            message: 'Error creating user',
            error: error.message
        });

    }
})

//update user
router.patch('/:id', async(req, res) => {
    try{
        const user = await User.findById(req.params.id);
        if(!user){
            return res.status(404).json({ message: 'User Not Found' })
        }

        Object.keys(req.body).forEach(key => {
            user[key] = req.body[key];
        })

        const updatedUser = await user.save()
        res.json(updatedUser)
    }catch(error){
        res.status(400).json({ message: error.message });
    }
})

router.delete('/:id', async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        await User.findByIdAndDelete(req.params.id);
        res.json({ message: 'User deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;