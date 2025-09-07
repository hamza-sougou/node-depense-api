const Depense = require("../models/Depense");

class DepenseRepository {
  async save(depenseData) {
    const depense = new Depense(depenseData);
    return await depense.save();
  }

  async findById(id) {
    return await Depense.findById(id);
  }
}

module.exports = DepenseRepository;
