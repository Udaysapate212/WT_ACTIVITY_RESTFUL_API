const mongoose = require('mongoose');

/**
 * Employee Schema
 * Defines the structure of employee documents in MongoDB
 */
const employeeSchema = new mongoose.Schema(
  {
    employeeId: {
      type: String,
      required: [true, 'Employee ID is required'],
      unique: true,
      trim: true,
      uppercase: true,
      match: [/^EMP\d{4}$/, 'Employee ID must be in format EMP0001'],
    },
    name: {
      type: String,
      required: [true, 'Employee name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters long'],
      maxlength: [100, 'Name cannot exceed 100 characters'],
    },
    position: {
      type: String,
      required: [true, 'Position is required'],
      trim: true,
      enum: {
        values: [
          'Software Engineer',
          'Senior Software Engineer',
          'Team Lead',
          'Project Manager',
          'QA Engineer',
          'DevOps Engineer',
          'Data Analyst',
          'HR Manager',
          'Other',
        ],
        message: '{VALUE} is not a valid position',
      },
    },
    experience: {
      type: String,
      required: [true, 'Experience level is required'],
      enum: {
        values: ['Junior', 'Mid-Level', 'Senior', 'Lead', 'Principal'],
        message: '{VALUE} is not a valid experience level',
      },
    },
    salary: {
      type: Number,
      required: [true, 'Salary is required'],
      min: [0, 'Salary cannot be negative'],
      max: [10000000, 'Salary seems unrealistic'],
    },
    totalYearsOfExperience: {
      type: Number,
      required: [true, 'Total years of experience is required'],
      min: [0, 'Years of experience cannot be negative'],
      max: [50, 'Years of experience seems unrealistic'],
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Index for faster queries
employeeSchema.index({ employeeId: 1 });
employeeSchema.index({ position: 1 });

// Virtual field for salary grade
employeeSchema.virtual('salaryGrade').get(function () {
  if (this.salary < 30000) return 'Entry Level';
  if (this.salary < 60000) return 'Mid Level';
  if (this.salary < 100000) return 'Senior Level';
  return 'Executive Level';
});

module.exports = mongoose.model('Employee', employeeSchema);
