class DepenseService {
  constructor(depenseRepository) {
    this.depenseRepository = depenseRepository;
  }

  async creerDepense(data) {
    return await this.depenseRepository.save(data);
  }

  async obtenirDepense(id) {
    return await this.depenseRepository.findById(id);
  }
}

module.exports = DepenseService;
