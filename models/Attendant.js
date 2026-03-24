const mongoose = require('mongoose');

const AttendantSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: [true, "Please add an attendant name"] 
  },
  staffId: { 
    type: String, 
    required: true, 
    unique: true // e.g., "STAFF001"
  },
  createdAt: { 
    type: Date, 
    default: Date.now 
  }
});

module.exports = mongoose.model('Attendant', AttendantSchema);