import { Schema, model } from "mongoose";

const userSchema = new Schema( {

    username: {
        type: String,
        required: [true, 'Username is required'],
        unique: true,
        maxLength: '15',
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true,
        match : [/[^@/t/r/n]+@[^@/t/r/n]+/, 'Please enter a valid email address'],
        
    },
    password: {
        type: String,
        required: [true, 'Password is required'],
        unique:true,
        minLength: '8',
        
    },
    });

    export default model('User', userSchema);
