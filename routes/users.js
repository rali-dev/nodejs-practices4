const express = require('express');
const router = express.Router();
const {body, validationResult} = require('express-validator');
const User = require('../models/user');
const mongoose = require('mongoose');
    
router.get('/', async(req, res) =>{
  const users = await User.find();
  res.json({
    data: users, 
    message: 'ok'
  });
});

router.get('/:id', async(req, res)=>{
  if(!mongoose.Types.ObjectId.isValid(req.params.id))
    return res.status(400).send('Invalid ID.');
   const user = await User.findById(req.params.id);
    if(!user) return res.status(404).json({
      data: null,
      message: 'The user with the given ID was not found.'
   });  
   res.status(200).json({
      data: user, 
      message: 'ok'
   });
})

router.post('/', [
    body('email', 'Invalid email').isEmail(),
    body('first_name', 'First name is required').notEmpty().isLength({min: 2}),
    body('last_name', 'Last name is required').notEmpty().isLength({min: 2}),
 ],async(req, res)=>{
  // return console.log(req.body);
  const errors = validationResult(req);
  if(!errors.isEmpty()){
    return res.status(400).json({errors: errors.array(), message: 'Invalid data'});
  }

  let newUser = new User({
    first_name: req.body.first_name,
    last_name: req.body.last_name,
    email: req.body.email
  });

  newUser = await newUser.save();
  res.json({
    data: newUser,
    message: 'ok'
  });
});  

router.put('/:id', [
    body('email', 'Invalid email').isEmail(),
    body('first_name', 'First name is required').notEmpty().isLength({min: 2}),
    body('last_name', 'Last name is required').notEmpty().isLength({min: 2}),
 ],async(req, res)=>{
  const errors = validationResult(req);
  if(!errors.isEmpty()){
    return res.status(400).json({errors: errors.array(), message: 'Invalid data'});
  }
  const user = await User.findByIdAndUpdate(req.params.id, {
    first_name: req.body.first_name,
    last_name: req.body.last_name,
    email: req.body.email
  }, {new: true});
  if(!user) return res.status(404).json({
    data: null,
    message: 'The user with the given ID was not found.'
  });

  res.json({
    data: user, 
    message: 'ok'
  });
});

router.delete('/:id', async(req,res)=>{
   const user = await User.findByIdAndDelete(req.params.id);
   if(!user) return res.status(404).json({
      data: null,
      message: 'The user with the given ID was not found.'
   });

   res.json({
      data: user, 
      message: 'ok'
   });
});

module.exports = router;