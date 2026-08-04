const express = require("express");
const router = express.Router();
const Resource = require("../models/Resource");

// GET /api/resources - list all, with optional ?category= and ?search= filters
router.get("/", async (req, res) => {
  try {
    const { category, search } = req.query;
    const query = {};

    if (category) query.category = category;
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { tags: { $regex: search, $options: "i" } },
      ];
    }

    const resources = await Resource.find(query).sort({ createdAt: -1 });
    res.json(resources);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch resources", error: err.message });
  }
});

// GET /api/resources/:id - get a single resource
router.get("/:id", async (req, res) => {
  try {
    const resource = await Resource.findById(req.params.id);
    if (!resource) return res.status(404).json({ message: "Resource not found" });
    res.json(resource);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch resource", error: err.message });
  }
});

// POST /api/resources - create a new resource
router.post("/", async (req, res) => {
  try {
    const resource = new Resource(req.body);
    const saved = await resource.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: "Failed to create resource", error: err.message });
  }
});

// PUT /api/resources/:id - update an existing resource
router.put("/:id", async (req, res) => {
  try {
    const updated = await Resource.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updated) return res.status(404).json({ message: "Resource not found" });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: "Failed to update resource", error: err.message });
  }
});

// DELETE /api/resources/:id - remove a resource
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Resource.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Resource not found" });
    res.json({ message: "Resource deleted", id: req.params.id });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete resource", error: err.message });
  }
});

module.exports = router;
