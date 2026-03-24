const express = require('express');
const router = express.Router();

// Import the controller functions
const { 
    createAttendant, 
    getAttendants, 
    loginAttendant 
} = require('../controllers/attendantController');

/**
 * @route   POST /api/attendants
 * @desc    Register a new library staff member
 */
router.post('/', createAttendant);

/**
 * @route   GET /api/attendants
 * @desc    Get a list of all library staff members
 */
router.get('/', getAttendants);

/**
 * @route   POST /api/attendants/login
 * @desc    Authenticate attendant and get JWT Token
 * @access  Public
 */
router.post('/login', loginAttendant);

module.exports = router;