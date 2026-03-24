const Attendant = require('../models/Attendant');
const jwt = require('jsonwebtoken');

/**
 * @desc    Create a new library attendant profile
 * @route   POST /api/attendants
 */
exports.createAttendant = async (req, res) => {
  try {
    const { name, staffId } = req.body;
    const attendant = new Attendant({ name, staffId });
    await attendant.save();
    res.status(201).json({ 
      message: "Attendant profile created!", 
      attendant 
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

/**
 * @desc    Get all library attendants
 * @route   GET /api/attendants
 */
exports.getAttendants = async (req, res) => {
  try {
    const attendants = await Attendant.find();
    res.status(200).json(attendants);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * @desc    Authenticate attendant (Login) and return JWT Token
 * @route   POST /api/attendants/login
 */
exports.loginAttendant = async (req, res) => {
  const { staffId } = req.body;
  try {
    // 1. Find attendant by their Staff ID
    let attendant = await Attendant.findOne({ staffId });
    if (!attendant) {
      return res.status(400).json({ msg: 'Invalid Staff ID. Access Denied.' });
    }

    // 2. Create the Token payload (contains the attendant's MongoDB ID)
    const payload = {
      user: { id: attendant.id }
    };

    // 3. Sign the token using your JWT_SECRET from the .env file
    // Expires in 3600 seconds (1 hour)
    jwt.sign(
      payload, 
      process.env.JWT_SECRET, 
      { expiresIn: 3600 }, 
      (err, token) => {
        if (err) throw err;
        res.json({ 
            message: "Login successful!",
            token 
        });
      }
    );
  } catch (err) {
    res.status(500).json({ error: "Server Error during login" });
  }
};