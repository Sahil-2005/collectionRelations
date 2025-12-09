const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  description: {
    type: String,
  },
  // This is the reference field
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',  // must match the model name exactly
    required: true,
  },
});

module.exports = mongoose.models.Product || mongoose.model('Product', productSchema);
