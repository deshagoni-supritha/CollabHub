const express = require('express');

const Message =
  require('../models/Message');

const router =
  express.Router();

router.post('/', async (req, res) => {

  try {

    const message =
      await Message.create(
        req.body
      );

    res.json(message);

  } catch (error) {

    res.status(500).json(error);

  }

});

router.get('/:projectId', async (req, res) => {

  try {

    const messages =
      await Message.find({

        projectId:
          req.params.projectId

      })
      .populate(
        'senderId',
        'name'
      );

    res.json(messages);

  } catch (error) {

    res.status(500).json(error);

  }

});

module.exports = router;