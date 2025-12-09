// controllers/relationsController.js
const mongoose = require("mongoose");



exports.getRelations = (req, res) => {
  try {
    const relations = {};

    for (const modelName of mongoose.modelNames()) {
      const schema = mongoose.model(modelName).schema;
      relations[modelName] = [];

      schema.eachPath((pathname, schemaType) => {
        if (schemaType.options?.ref) {
          relations[modelName].push(schemaType.options.ref);
        }

        if (
          schemaType.$isMongooseArray &&
          schemaType.caster?.options?.ref
        ) {
          relations[modelName].push(schemaType.caster.options.ref);
        }
      });
    }

    return res.status(200).json({
      success: true,
      data: relations,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};
