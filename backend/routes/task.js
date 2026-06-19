const express = require('express');
const Task = require('../models/Task');

const router = express.Router();

router.post('/', async (req, res) => {

  try {

    const task = await Task.create(req.body);

    res.status(201).json(task);

  } catch (error) {

    res.status(500).json(error);

  }

});

router.get('/', async (req, res) => {

  const tasks = await Task.find();

  res.json(tasks);

});

router.put('/:id', async (req, res) => {

  const task = await Task.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  res.json(task);

});

module.exports = router;