const mongoose = require('mongoose');

const AuthorSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: [true, "Please add an author name"] 
  },
  bio: { 
    type: String 
  },
  createdAt: { 
    type: Date, 
    default: Date.now 
  }
});

module.exports = mongoose.model('Author', AuthorSchema);