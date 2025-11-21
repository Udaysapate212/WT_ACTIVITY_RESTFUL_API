const { body } = require('express-validator');

/**
 * Validation rules for creating an employee
 */
const createEmployeeValidation = [
  body('employeeId')
    .trim()
    .notEmpty()
    .withMessage('Employee ID is required')
    .matches(/^EMP\d{4}$/)
    .withMessage('Employee ID must be in format EMP0001'),
  
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Name is required')
    .isLength({ min: 2, max: 100 })
    .withMessage('Name must be between 2 and 100 characters'),
  
  body('position')
    .trim()
    .notEmpty()
    .withMessage('Position is required')
    .isIn([
      'Software Engineer',
      'Senior Software Engineer',
      'Team Lead',
      'Project Manager',
      'QA Engineer',
      'DevOps Engineer',
      'Data Analyst',
      'HR Manager',
      'Other',
    ])
    .withMessage('Invalid position'),
  
  body('experience')
    .trim()
    .notEmpty()
    .withMessage('Experience level is required')
    .isIn(['Junior', 'Mid-Level', 'Senior', 'Lead', 'Principal'])
    .withMessage('Invalid experience level'),
  
  body('salary')
    .notEmpty()
    .withMessage('Salary is required')
    .isNumeric()
    .withMessage('Salary must be a number')
    .isFloat({ min: 0, max: 10000000 })
    .withMessage('Salary must be between 0 and 10,000,000'),
  
  body('totalYearsOfExperience')
    .notEmpty()
    .withMessage('Total years of experience is required')
    .isNumeric()
    .withMessage('Total years of experience must be a number')
    .isFloat({ min: 0, max: 50 })
    .withMessage('Total years of experience must be between 0 and 50'),
];

/**
 * Validation rules for updating an employee
 */
const updateEmployeeValidation = [
  body('employeeId')
    .optional()
    .trim()
    .matches(/^EMP\d{4}$/)
    .withMessage('Employee ID must be in format EMP0001'),
  
  body('name')
    .optional()
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Name must be between 2 and 100 characters'),
  
  body('position')
    .optional()
    .trim()
    .isIn([
      'Software Engineer',
      'Senior Software Engineer',
      'Team Lead',
      'Project Manager',
      'QA Engineer',
      'DevOps Engineer',
      'Data Analyst',
      'HR Manager',
      'Other',
    ])
    .withMessage('Invalid position'),
  
  body('experience')
    .optional()
    .trim()
    .isIn(['Junior', 'Mid-Level', 'Senior', 'Lead', 'Principal'])
    .withMessage('Invalid experience level'),
  
  body('salary')
    .optional()
    .isNumeric()
    .withMessage('Salary must be a number')
    .isFloat({ min: 0, max: 10000000 })
    .withMessage('Salary must be between 0 and 10,000,000'),
  
  body('totalYearsOfExperience')
    .optional()
    .isNumeric()
    .withMessage('Total years of experience must be a number')
    .isFloat({ min: 0, max: 50 })
    .withMessage('Total years of experience must be between 0 and 50'),
];

module.exports = {
  createEmployeeValidation,
  updateEmployeeValidation,
};
