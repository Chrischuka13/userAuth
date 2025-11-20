const mongoose = require('mongoose')
const bcrypt = require('bcrypt')
const Schema = mongoose.Schema
const {isEmail} = require('validator')
const jwt = require('jsonwebtoken')

const userSchema = new Schema({
    name: {
        type: String,
        required: [true, 'Please provide a name']
    },
    email: {
        type: String,
        required: [true, 'Please provide an email'],
        unique: true,
        validator: [isEmail, 'Please provide a valid email']
    },
    password: {
        type: String,
        required: [true, 'Please provide a password'],
        minlength: [7, 'Password must be at least 7 characters long']
    }
}, { timestamps: true})


// salt/hashPassword before saving to database
userSchema.pre('save', async function (next) {
    const salt = await bcrypt.genSalt()
    this.password = await bcrypt.hash(this.password, salt)
      next()
})
// compare if userpassword is the same with database
userSchema.methods.comparePassword = async function (userPassword) {
    const isCorrect = await bcrypt.compare(userPassword, this.password)
    return isCorrect
}
// setup jwt token generation method
userSchema.methods.generateToken = function () {
    return jwt.sign(
        {userId: this._id, name: this.name},
        process.env.jwt_secret, {expiresIn: '1d'}
    );
};

module.exports = mongoose.model('User', userSchema)