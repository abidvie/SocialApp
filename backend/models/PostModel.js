
import mongoose from 'mongoose';

const postSchema = new mongoose.Schema({

    // Post author
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },

    // Post content
  

    // Images and videos
    media: [
        {
            url: {
                type: String,
                required: true
            },

            publicId: {
                type: String,
                default: ''
            },

            type: {
                type: String,
                enum: ['image', 'video'],
                required: true
            },

            caption: {
                type: String,
                trim: true,
            }
        }
    ],

    // Users who liked this post
    likes: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User'
        }
    ],

    comments: [
        {
           user: {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'User',
                required: true
            },
            text: {
                type: String,
                trim: true,
                maxlength: 500,
                required: true
            },
            createdAt: {
                type: Date,
                default: Date.now
            }
        }
    ],

    // Users mentioned in the post
    mentions: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User'
        }
    ],

    // Hashtags
    hashtags: [
        {
            type: String,
            trim: true,
            lowercase: true
        }
    ],

    // Post location
    location: {
        name: {
            type: String,
            default: ''
        },

        coordinates: {
            latitude: Number,
            longitude: Number
        }
    },

    // Post visibility
    visibility: {
        type: String,
        enum: ['public', 'followers', 'private'],
        default: 'public'
    },

    // Sharing another user's post
    sharedPost: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Post',
        default: null
    },

    savedPosts: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Post'
    }],

    // Editing status
    isEdited: {
        type: Boolean,
        default: false
    },

    // Comments count
    commentsCount: {
        type: Number,
        default: 0
    },

    // Shares count
    sharesCount: {
        type: Number,
        default: 0
    },
    likesCount: {
        type: Number,
        default: 0
    }

}, {
    timestamps: true
});


// Indexes for faster queries
postSchema.index({ user: 1, createdAt: -1 });
postSchema.index({ createdAt: -1 });
postSchema.index({ hashtags: 1 });




const Post = mongoose.model('Post', postSchema);

export default Post;
