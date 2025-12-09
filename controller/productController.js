const Product = require('../models/product');
const Category = require('../models/category');

// Create product
exports.createProduct = async (req, res) => {
  try {
    const { name, price, description, category } = req.body;
    const newProduct = new Product({ name, price, description, category });
    await newProduct.save();
    res.status(201).json({ message: 'Product created successfully', product: newProduct });
  } catch (error) {
    res.status(500).json({ message: 'Error creating product', error: error.message });
  }
};

// Get all products (with populated category)
exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.find().populate('category', 'name description');
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching products', error: error.message });
  }
};

exports.getTotalProductsPerCategory = async (req, res) => {
  try {
    const result = await Product.aggregate([
      {
        $lookup: {
          from: "categories",        // collection name in MongoDB
          localField: "category",    // field in Product model
          foreignField: "_id",       // field in Category model
          as: "categoryDetails"      // result field name
        }
      },
      { $unwind: "$categoryDetails" },
      {
        $group: {
          _id: "$categoryDetails.name",   // group by category name
          totalProducts: { $sum: 1 }      // count each product
        }
      },
      {
        $sort: { totalProducts: -1 }      // optional: sort by count descending
      }
    ]);

    res.status(200).json(result);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Aggregation error", error: error.message });
  }
};

// Get products grouped by category (returns each category with its products)
exports.getProductsByCategory = async (req, res) => {
  try {
    const result = await Category.aggregate([
      {
        $lookup: {
          from: 'products', // MongoDB collection name (lowercase plural by default)
          localField: '_id',
          foreignField: 'category',
          as: 'products'
        }
      },
      {
        $project: {
          _id: 1,
          name: 1,
          description: 1,
          products: 1
        }
      }
    ]);

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching category-product relations', error: error.message });
  }
};
