
import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({

    username: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true
    },

    fullName: {
        type: String,
        required: true,
        trim: true
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },

    password: {
        type: String,
        required: true,
        minlength: 6
    },

    profilePicture: {
        type: String,
        default: ''
    },

    coverPicture: {
        type: String,
        default: ''
    },

    bio: {
        type: String,
        maxlength: 300,
        default: ''
    },

    location: {
        type: String,
        default: ''
    },

    followers: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }],

    following: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }],

    isVerified: {
        type: Boolean,
        default: false
    },

    isPrivate: {
        type: Boolean,
        default: false
    },

    savedPosts: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Post'
    }],

    posts: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Post'
    }],

    reels: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Reel'
    }],

    stories: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Story'
    }],


}, { timestamps: true });


const User = mongoose.model('User', userSchema);

export default User;
