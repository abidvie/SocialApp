
import mongoose from 'mongoose';

const reelSchema = new mongoose.Schema(
    {
        // Reel owner
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
            index: true
        },

        // Video information
        video: {
            url: {
                type: String,
                required: true
            },
            publicId: {
                type: String,
                required: true
            },
            duration: {
                type: Number,
                required: true
            },
            width: Number,
            height: Number,
            format: String,
            thumbnail: {
                type: String,
                default: ''
            }
        },

        // Reel content
        caption: {
            type: String,
            trim: true,
            maxlength: 2200,
            default: ''
        },

        hashtags: [{
            type: String,
            trim: true,
            lowercase: true
        }],

        // Audio information
        audio: {
            title: {
                type: String,
                default: 'Original audio'
            },
            artist: {
                type: String,
                default: ''
            },
            audioUrl: {
                type: String,
                default: ''
            },
            isOriginal: {
                type: Boolean,
                default: true
            }
        },

        // Engagement counters
        likesCount: {
            type: Number,
            default: 0,
            min: 0
        },
        commentsCount: {
            type: Number,
            default: 0,
            min: 0
        },
        viewsCount: {
            type: Number,
            default: 0,
            min: 0
        },
        sharesCount: {
            type: Number,
            default: 0,
            min: 0
        },
        savesCount: {
            type: Number,
            default: 0,
            min: 0
        },

        // Reel settings
        visibility: {
            type: String,
            enum: ['public', 'followers', 'private'],
            default: 'public'
        },

        allowComments: {
            type: Boolean,
            default: true
        },

        allowRemix: {
            type: Boolean,
            default: true
        },

        // Location
        location: {
            name: {
                type: String,
                default: ''
            }
        },
        
        // Content moderation
        status: {
            type: String,
            enum: ['processing', 'published', 'archived', 'removed'],
            default: 'processing'
        },

        isPinned: {
            type: Boolean,
            default: false
        },

        publishedAt: {
            type: Date,
            default: null
        }
    },
    {
        timestamps: true
    }
);

// Useful indexes
reelSchema.index({ user: 1, createdAt: -1 });
reelSchema.index({ visibility: 1, status: 1, createdAt: -1 });
reelSchema.index({ hashtags: 1 });

const Reel = mongoose.model('Reel', reelSchema);

export default Reel;
