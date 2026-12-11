const mongoose = require('mongoose');

const makeController = (Model, idField, searchableFields) => ({
  create: async (req, res, next) => {
    try {
      const record = await Model.create(req.body);
      res.status(201).json({ success: true, data: record });
    } catch (error) { next(error); }
  },
  list: async (req, res, next) => {
    try {
      const page = Math.max(1, Number.parseInt(req.query.page, 10) || 1);
      const limit = Math.min(100, Math.max(1, Number.parseInt(req.query.limit, 10) || 100));
      const filter = {};
      if (req.query.status) filter.status = req.query.status;
      if (req.query.department) filter.department = req.query.department;
      if (req.query.search) {
        const escaped = req.query.search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        filter.$or = searchableFields.map(field => ({ [field]: { $regex: escaped, $options: 'i' } }));
      }
      const [items, total] = await Promise.all([
        Model.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit),
        Model.countDocuments(filter)
      ]);
      res.json({ success: true, data: items, pagination: { total, page, pages: Math.ceil(total / limit) } });
    } catch (error) { next(error); }
  },
  get: async (req, res, next) => {
    try {
      if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ success: false, message: 'Invalid record ID' });
      const record = await Model.findById(req.params.id);
      if (!record) return res.status(404).json({ success: false, message: 'Record not found' });
      res.json({ success: true, data: record });
    } catch (error) { next(error); }
  },
  update: async (req, res, next) => {
    try {
      if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ success: false, message: 'Invalid record ID' });
      const record = await Model.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
      if (!record) return res.status(404).json({ success: false, message: 'Record not found' });
      res.json({ success: true, data: record });
    } catch (error) { next(error); }
  },
  remove: async (req, res, next) => {
    try {
      if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ success: false, message: 'Invalid record ID' });
      const record = await Model.findByIdAndDelete(req.params.id);
      if (!record) return res.status(404).json({ success: false, message: 'Record not found' });
      res.json({ success: true, message: 'Record deleted' });
    } catch (error) { next(error); }
  }
});

module.exports = makeController;
