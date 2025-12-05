const mongoose = require('mongoose');

const disasterSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: String,
  type: {
    type: String,
    enum: ['earthquake', 'flood', 'hurricane', 'wildfire', 'tornado', 'tsunami', 'landslide', 'drought', 'other'],
    required: true
  },
  severity: {
    type: String,
    enum: ['low', 'medium', 'high', 'critical'],
    default: 'medium'
  },
  location: {
    type: {
      type: String,
      enum: ['Point'],
      default: 'Point'
    },
    coordinates: [Number] // [longitude, latitude]
  },
  address: String,
  reportedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  reportedByName: String,
  mediaUrls: [String],
  status: {
    type: String,
    enum: ['active', 'ongoing', 'resolved'],
    default: 'active'
  },
  affectedPeople: {
    type: Number,
    default: 0
  },
  casualties: {
    type: Number,
    default: 0
  },
  damageEstimate: String,
  responses: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Response'
  }],
  notifications: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Notification'
  }],
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

disasterSchema.index({ location: '2dsphere' });
disasterSchema.index({ type: 1, createdAt: -1 });

module.exports = mongoose.model('Disaster', disasterSchema);
