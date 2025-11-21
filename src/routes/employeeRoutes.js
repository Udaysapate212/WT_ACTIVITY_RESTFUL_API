const express = require('express');
const router = express.Router();
const {
  getAllEmployees,
  getEmployeeById,
  createEmployee,
  updateEmployee,
  deleteEmployee,
} = require('../controllers/employeeController');
const {
  createEmployeeValidation,
  updateEmployeeValidation,
} = require('../middleware/validators');

/**
 * @route   GET /api/employees
 * @desc    Get all employees with optional filtering and sorting
 * @query   position, experience, minSalary, maxSalary, sort
 */
router.get('/', getAllEmployees);

/**
 * @route   GET /api/employees/:id
 * @desc    Get single employee by ID
 */
router.get('/:id', getEmployeeById);

/**
 * @route   POST /api/employees
 * @desc    Create new employee
 */
router.post('/', createEmployeeValidation, createEmployee);

/**
 * @route   PUT /api/employees/:id
 * @desc    Update employee
 */
router.put('/:id', updateEmployeeValidation, updateEmployee);

/**
 * @route   DELETE /api/employees/:id
 * @desc    Delete employee
 */
router.delete('/:id', deleteEmployee);

module.exports = router;
