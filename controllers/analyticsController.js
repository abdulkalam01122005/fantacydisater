const Disaster = require('../models/Disaster');

// Get disaster statistics
exports.getStatistics = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;

    let query = {};
    if (startDate || endDate) {
      query.createdAt = {};
      if (startDate) query.createdAt.$gte = new Date(startDate);
      if (endDate) query.createdAt.$lte = new Date(endDate);
    }

    const total = await Disaster.countDocuments(query);
    const byType = await Disaster.aggregate([
      { $match: query },
      { $group: { _id: '$type', count: { $sum: 1 } } }
    ]);
    const bySeverity = await Disaster.aggregate([
      { $match: query },
      { $group: { _id: '$severity', count: { $sum: 1 } } }
    ]);
    const byStatus = await Disaster.aggregate([
      { $match: query },
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);

    const totalAffected = await Disaster.aggregate([
      { $match: query },
      { $group: { _id: null, total: { $sum: '$affectedPeople' } } }
    ]);

    const totalCasualties = await Disaster.aggregate([
      { $match: query },
      { $group: { _id: null, total: { $sum: '$casualties' } } }
    ]);

    res.json({
      total,
      byType,
      bySeverity,
      byStatus,
      totalAffected: totalAffected[0]?.total || 0,
      totalCasualties: totalCasualties[0]?.total || 0
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Export disasters data
exports.exportData = async (req, res) => {
  try {
    const { format = 'json', startDate, endDate } = req.query;

    let query = {};
    if (startDate || endDate) {
      query.createdAt = {};
      if (startDate) query.createdAt.$gte = new Date(startDate);
      if (endDate) query.createdAt.$lte = new Date(endDate);
    }

    const disasters = await Disaster.find(query)
      .populate('reportedBy', 'username email')
      .sort({ createdAt: -1 });

    if (format === 'csv') {
      let csv = 'ID,Title,Type,Severity,Status,Affected People,Casualties,Location,Reported By,Date\n';
      disasters.forEach(d => {
        csv += `"${d._id}","${d.title}","${d.type}","${d.severity}","${d.status}","${d.affectedPeople}","${d.casualties}","${d.address}","${d.reportedByName}","${d.createdAt}"\n`;
      });
      res.type('text/csv').send(csv);
    } else {
      res.json(disasters);
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get disaster trends
exports.getTrends = async (req, res) => {
  try {
    const { days = 30 } = req.query;
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - parseInt(days));

    const trends = await Disaster.aggregate([
      {
        $match: {
          createdAt: { $gte: startDate }
        }
      },
      {
        $group: {
          _id: {
            date: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
            type: '$type'
          },
          count: { $sum: 1 }
        }
      },
      {
        $sort: { '_id.date': 1 }
      }
    ]);

    res.json(trends);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
