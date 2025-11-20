const User = require('../models/auth')
const handleError = require('../utils/handleError')

const register = async(req, res) => {
    try {
        const user = await User.create(req.body)
        res.status(201).json({success: true, user})
    } catch (error) {
        // console.log(error);
        const errors = handleError(error)
        res.status(400).json(errors)
    }
}

const login = async(req, res) => {
    // email and password presence check
    const {email, password} = req.body
    if (!email || !password) {
        return res.status(400).json({success: false, msg: 'Please provide necessary information'})
    }
    try {
        // check if user exists
        const userExists = await User.findOne({email})
        if (!userExists) {
            // return res.status(400).json({success: false, msg: 'Email has not been registered'})
            throw Error('incorrect email')
        }
        // compare password
        const authenticated = await userExists.comparePassword(password)
        if (!authenticated) {
            // return res.status(400).json({success: false, msg: 'email or password is incorrect'})
            throw Error("incorrect password");
            
        }
        // generate token
        const token = userExists.generateToken()
        res.status(200).json({success: true, user: {name: userExists.name, email: userExists.email, password: userExists.password}, token, authenticated})
    } catch (error) {
        // res.json({error})
        const errors = handleError(error)
        res.status(404).json(errors)
    }
}

module.exports = {register, login}