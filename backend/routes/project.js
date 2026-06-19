const express = require('express');
const Project = require('../models/Project');

const router = express.Router();

router.post('/', async (req, res) => {

  try {

    const project = await Project.create(req.body);

    res.status(201).json(project);

  } catch (error) {

    res.status(500).json(error);

  }

});

router.get('/', async (req, res) => {

  try {

    const projects = await Project.find();

    res.json(projects);

  } catch (error) {

    res.status(500).json(error);

  }

});
router.get('/owner/:userId', async (req, res) => {

  try {

    const projects =
      await Project.find({

        owner: req.params.userId

      });

    res.json(projects);

  } catch (error) {

    res.status(500).json(error);

  }

});
router.get('/:id', async (req, res) => {

  try {

    const project =
      await Project.findById(
        req.params.id
      )
      .populate(
        'owner',
        'name email'
      );

    res.json(project);

  } catch (error) {

    res.status(500).json(error);

  }

});
module.exports = router;