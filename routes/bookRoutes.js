const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth'); // Import the JWT security check
const { 
    borrowBook, 
    returnBook, 
    getAllBooks, 
    createBook 
} = require('../controllers/bookController');

/**
 * @route   GET /api/books
 * @desc    Get all books (Public - Anyone can see the catalog)
 */
router.get('/', getAllBooks);

/**
 * @route   POST /api/books
 * @desc    Add a new book (Protected - Staff only)
 */
router.post('/', auth, createBook); 

/**
 * @route   POST /api/books/:id/borrow
 * @desc    Borrow a book (Protected - Staff only)
 */
router.post('/:id/borrow', auth, borrowBook); 

/**
 * @route   POST /api/books/:id/return
 * @desc    Return a book (Protected - Staff only)
 */
router.post('/:id/return', auth, returnBook);

module.exports = router;