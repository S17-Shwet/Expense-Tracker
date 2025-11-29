const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const UserSchema = new Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
    },
    // we are going to track userwise expenses
    // using embedded approach bcz we assume that user will not exceed 16 mb 
    expenses: [

        {
            text:
            {
                type:String,
                required:true
            },
            amount:
            {
                type: Number,
                requuired:true
            },
            createdAt:
            {
                type: Date,
                default: Date.now
            }
        }

    ]
});

const UserModel = mongoose.model('users', UserSchema);
module.exports = UserModel;