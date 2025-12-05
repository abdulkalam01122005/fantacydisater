const mongoose = require('mongoose');

const responseSchema = new mongoose.Schema({
  disaster: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Disaster',
    required: true
  },
  responder: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  organization: String,
  responseType: {
    type: String,
    enum: ['rescue', 'medical', 'evacuation', 'shelter', 'food', 'supplies', 'other'],
    required: true
  },
  status: {
    type: String,
    enum: ['planned', 'in_progress', 'completed'],
    default: 'planned'
  },
  description: String,
  resourcesNeeded: [String],
  volunteersNeeded: Number,
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Response', responseSchema);
