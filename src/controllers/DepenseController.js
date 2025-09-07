class DepenseController {
  constructor(depenseService) {
    this.depenseService = depenseService;
  }

  creerDepense = async (req, res) => {
    try {
      const depense = await this.depenseService.creerDepense(req.body);
      res.status(201).json(depense);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  };

  obtenirDepense = async (req, res) => {
    try {
      const depense = await this.depenseService.obtenirDepense(req.params.id);
      if (!depense) {
        return res.status(404).json({ message: "Dépense non trouvée" });
      }
      res.json(depense);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  };
}

module.exports = DepenseController;
