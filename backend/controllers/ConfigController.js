const Configuration = require("../models/Configuration");

exports.getConfigById = async (req, res) => {
  try {
    const config = await Configuration.findOne({ configurationId: req.params.id });
    if (!config) return res.status(404).json({ message: "Not found" });
    res.json(config.data);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

exports.updateRemark = async (req, res) => {
  try {
    const updated = await Configuration.findOneAndUpdate(
      { configurationId: req.params.id },
      { remark: req.body.remark },
      { new: true }
    );
    if (!updated) return res.status(404).json({ message: "Not found" });
    res.json({ message: "success" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
