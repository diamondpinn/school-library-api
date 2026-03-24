const Author = require('../models/Author');

// Create a new Author
exports.createAuthor = async (req, res) => {
  try {
    const { name, bio } = req.body;
    const author = new Author({ name, bio });
    await author.save();
    res.status(201).json({ message: "Author created!", author });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Get all Authors
exports.getAuthors = async (req, res) => {
  try {
    const authors = await Author.find();
    res.status(200).json(authors);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};