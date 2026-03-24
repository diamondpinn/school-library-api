const Book = require('../models/Book');

// 1. Create a New Book (With Duplicate ISBN Prevention)
exports.createBook = async (req, res) => {
  try {
    const book = new Book(req.body);
    await book.save();
    res.status(201).json({ message: "Book added to library!", book });
  } catch (err) {
    // Check for duplicate ISBN error
    if (err.code === 11000) {
      return res.status(400).json({ error: "A book with this ISBN already exists!" });
    }
    res.status(400).json({ error: err.message });
  }
};

// 2. Get All Books (With Overdue Check, Search, Pagination & Populate)
exports.getAllBooks = async (req, res) => {
  try {
    const { page = 1, limit = 10, title } = req.query;
    
    // Search Logic (case-insensitive regex)
    const query = title ? { title: new RegExp(title, 'i') } : {};

    const books = await Book.find(query)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .populate('authors')
      .populate('borrowedBy')
      .populate('issuedBy');

    const today = new Date();

    // FINAL BONUS: Overdue Logic
    const dataWithOverdueStatus = books.map(book => {
      const b = book.toObject(); // Convert Mongoose Doc to plain Object
      
      // If book is OUT and returnDate is in the past, set isOverdue to true
      if (b.status === 'OUT' && b.returnDate && new Date(b.returnDate) < today) {
        b.isOverdue = true;
      } else {
        b.isOverdue = false;
      }
      return b;
    });

    res.status(200).json({
      count: await Book.countDocuments(query),
      page: Number(page),
      limit: Number(limit),
      data: dataWithOverdueStatus
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 3. Borrow a Book (Logic to update status using JWT User ID)
exports.borrowBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ msg: "Book not found" });

    // Prevention logic: Don't borrow a book that is already out
    if (book.status === 'OUT') {
      return res.status(400).json({ msg: "Book is already borrowed" });
    }

    book.status = 'OUT';
    book.borrowedBy = req.body.studentId;
    
    // IMPORTANT: req.user.id comes from the Auth Middleware (the JWT token)
    book.issuedBy = req.user.id; 
    book.returnDate = req.body.returnDate;

    await book.save();
    res.json({ msg: "Book Borrowed Successfully", book });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 4. Return a Book (Resets fields to null)
exports.returnBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ msg: "Book not found" });

    // Check if it's already in
    if (book.status === 'IN') {
      return res.status(400).json({ msg: "Book is already in the library" });
    }

    book.status = 'IN';
    book.borrowedBy = null;
    book.issuedBy = null;
    book.returnDate = null;

    await book.save();
    res.json({ msg: "Book Returned Successfully", book });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};