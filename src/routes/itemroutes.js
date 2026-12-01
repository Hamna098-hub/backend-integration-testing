
import express from "express";
import AppDataSource from "../config/data-source.js";

const router = express.Router();

const itemRepo = AppDataSource.getRepository("item");

router.post("/", async (req, res) => {
    try {
        const newItem = itemRepo.create({
            name: req.body.name
        });

        const saved = await itemRepo.save(newItem);

        res.status(201).json(saved);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.get("/", async (req, res) => {
    try {
        const items = await itemRepo.find();
        res.json(items);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

export default router;
