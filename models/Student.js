const mongoose = require('mongoose');

const StudentSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: [true, "Please add a student name"] 
  },
  email: { 
    type: String, 
    required: true, 
    unique: true // Prevents duplicate emails
  },
  studentId: { 
    type: String, 
    required: true, 
    unique: true // e.g., "STU123"
  },
  createdAt: { 
    type: Date, 
    default: Date.now 
  }
});

module.exports = mongoose.model('Student', StudentSchema);