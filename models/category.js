const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
  },
  description: {
    type: String,
  },
  product: {
    type: mongoose.Schema.Types.ObjectId,
        ref: 'Product',  // must match the model name exactly
        required: true,
  },
});

module.exports = mongoose.models.Category || mongoose.model('Category', categorySchema);
