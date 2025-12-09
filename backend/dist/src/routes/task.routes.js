"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const prisma_1 = require("../prisma");
const router = (0, express_1.Router)();
// Get all tasks
router.get('/', async (req, res) => {
    try {
        const tasks = await prisma_1.prisma.task.findMany();
        res.json(tasks);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch tasks' });
    }
});
// Create a task
router.post('/', async (req, res) => {
    try {
        const { title, description } = req.body;
        const task = await prisma_1.prisma.task.create({
            data: { title, description },
        });
        res.json(task);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to create task' });
    }
});
exports.default = router;
