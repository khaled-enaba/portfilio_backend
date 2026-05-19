const { body, param, validationResult } = require('express-validator');

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

const validateProject = [
  body('title').notEmpty().withMessage('Title is required'),
  body('image').notEmpty().withMessage('Image is required'),
  body('desc').notEmpty().withMessage('Description is required'),
  body('live').optional().isURL().withMessage('Live link must be a valid URL'),
  body('github').optional().isURL().withMessage('GitHub link must be a valid URL'),
  handleValidationErrors
];

const validateId = [
  param('id').isMongoId().withMessage('Invalid ID'),
  handleValidationErrors
];

module.exports = {
  validateProject,
  validateId
};