const express = require("express");
const router = express.Router();

const {
  createPatient,
  getPatients,
  getPatientById,
  updatePatient,
  deletePatient,
  searchPatients
} = require("../controllers/patientController");


// Register new patient
router.post("/patients", createPatient);

// Get all patients
router.get("/patients", getPatients);

// Get patient by ID
router.get("/patients/:id", getPatientById);

// Update patient
router.put("/patients/:id", updatePatient);

// Delete patient
router.delete("/patients/:id", deletePatient);

// Search patient by name or disease
router.get("/patients/search/name", searchPatients);

module.exports = router;