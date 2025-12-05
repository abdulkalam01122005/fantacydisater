const Disaster = require('../models/Disaster');
const Notification = require('../models/Notification');
const User = require('../models/User');

// Report a new disaster
exports.reportDisaster = async (req, res) => {
  try {
    const { title, description, type, severity, latitude, longitude, address, affectedPeople, casualties, damageEstimate, mediaUrls } = req.body;

    const disaster = new Disaster({
      title,
      description,
      type,
      severity,
      location: {
        type: 'Point',
        coordinates: [longitude, latitude]
      },
      address,
      reportedBy: req.user.userId,
      reportedByName: req.user.username,
      mediaUrls: mediaUrls || [],
      affectedPeople,
      casualties,
      damageEstimate,
      status: 'active'
    });

    await disaster.save();

    // Broadcast to nearby users
    await broadcastDisasterAlert(disaster);

    res.status(201).json(disaster);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all disasters with filters
exports.getDisasters = async (req, res) => {
  try {
    const { type, severity, status, limit = 50, page = 1, latitude, longitude } = req.query;

    let query = {};

    if (type) query.type = type;
    if (severity) query.severity = severity;
    if (status) query.status = status;

    if (latitude && longitude) {
      query.location = {
        $near: {
          $geometry: {
            type: 'Point',
            coordinates: [parseFloat(longitude), parseFloat(latitude)]
          },
          $maxDistance: 50000 // 50km
        }
      };
    }

    const disasters = await Disaster.find(query)
      .limit(parseInt(limit))
      .skip((parseInt(page) - 1) * parseInt(limit))
      .sort({ createdAt: -1 })
      .populate('reportedBy', 'username email')
      .populate('responses');

    const total = await Disaster.countDocuments(query);

    res.json({
      disasters,
      total,
      pages: Math.ceil(total / parseInt(limit))
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get single disaster
exports.getDisasterById = async (req, res) => {
  try {
    const disaster = await Disaster.findById(req.params.id)
      .populate('reportedBy', 'username email')
      .populate('responses')
      .populate('notifications');

    if (!disaster) {
      return res.status(404).json({ message: 'Disaster not found' });
    }

    res.json(disaster);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update disaster
exports.updateDisaster = async (req, res) => {
  try {
    const { status, severity, affectedPeople, casualties, damageEstimate } = req.body;

    const disaster = await Disaster.findByIdAndUpdate(
      req.params.id,
      {
        status,
        severity,
        affectedPeople,
        casualties,
        damageEstimate,
        updatedAt: Date.now()
      },
      { new: true }
    );

    res.json(disaster);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete disaster
exports.deleteDisaster = async (req, res) => {
  try {
    await Disaster.findByIdAndDelete(req.params.id);
    res.json({ message: 'Disaster deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Broadcast disaster alert to nearby users
async function broadcastDisasterAlert(disaster) {
  try {
    // Find users within 50km radius
    const nearbyUsers = await User.find({
      location: {
        $near: {
          $geometry: {
            type: 'Point',
            coordinates: disaster.location.coordinates
          },
          $maxDistance: 50000 // 50km
        }
      },
      'notificationPreferences.disasterTypes': { $in: [disaster.type] }
    });

    // Create notifications
    const notifications = nearbyUsers.map(user => ({
      recipient: user._id,
      disaster: disaster._id,
      type: 'nearby_alert',
      title: `${disaster.type.toUpperCase()} Alert in Your Area`,
      message: `A ${disaster.severity} severity ${disaster.type} has been reported. ${disaster.description || ''}`
    }));

    await Notification.insertMany(notifications);

    // Emit via WebSocket (will be handled in server.js)
    return notifications;
  } catch (error) {
    console.error('Error broadcasting alert:', error);
  }
}

exports.broadcastDisasterAlert = broadcastDisasterAlert;
