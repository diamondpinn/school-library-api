const Student = require('../models/Student');

exports.createStudent = async (req, res) => {
  try {
    const { name, email, studentId } = req.body;
    const student = new Student({ name, email, studentId });
    await student.save();
    res.status(201).json({ message: "Student registered!", student });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getStudents = async (req, res) => {
  try {
    const students = await Student.find();
    res.status(200).json(students);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};