
import mongoose from 'mongoose';

const storySchema = new mongoose.Schema(
  {
    // Story owner
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true
    },

    // Story media (image or video)
    media: {
      url: { type: String, required: true },
      publicId: { type: String, required: true },

      type: {
        type: String,
        enum: ['image', 'video'],
        required: true
      },

      duration: { type: Number, default: 0 },
      width: Number,
      height: Number,
      format: String
    },

    viewers: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
      }
    ],

    likers: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
      }
    ],

    // Optional text on the story
    text: {
      content: { type: String, trim: true, maxlength: 500, default: '' },
      backgroundColor: { type: String, default: '#000000' },
      textColor: { type: String, default: '#FFFFFF' }
    },

    // Story privacy
    visibility: {
      type: String,
      enum: ['public', 'followers', 'close_friends'],
      default: 'followers'
    },

    // Engagement counters
    viewsCount: { type: Number, default: 0, min: 0 },
    likesCount: { type: Number, default: 0, min: 0 },
    repliesCount: { type: Number, default: 0, min: 0 },

    // Story status
    status: {
      type: String,
      enum: ['active', 'archived', 'removed'],
      default: 'active'
    },

    // Expiration
    expiresAt: {
      type: Date,
      required: true,
      index: true
    },

    // Optional archive setting
    isArchived: { type: Boolean, default: false }
  },
  { timestamps: true }
);

// Indexes
storySchema.index({ user: 1, createdAt: -1 });
storySchema.index({ status: 1, expiresAt: 1 });
storySchema.index({ user: 1, status: 1, expiresAt: 1 });

const Story = mongoose.model('Story', storySchema);

export default Story;
