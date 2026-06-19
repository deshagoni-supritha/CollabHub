const express = require('express');
const JoinRequest = require('../models/JoinRequest');

const router = express.Router();
const TeamMember =
  require('../models/TeamMember');

router.post('/', async (req, res) => {

  try {

    const existingRequest =
      await JoinRequest.findOne({
        projectId: req.body.projectId,
        userId: req.body.userId,
        status: 'Pending'
      });

    if (existingRequest) {

  return res.status(400).json({
    message:
      'You already have a pending request'
  });

}

const member =
  await TeamMember.findOne({

    projectId:
      req.body.projectId,

    userId:
      req.body.userId

  });

if (member) {

  return res.status(400).json({

    message:
      'Already a team member'

  });

}

const request =
  await JoinRequest.create(
    req.body
  );

    res.status(201).json(request);

  } catch (error) {

    res.status(500).json(error);

  }

});

router.get('/project/:projectId', async (req, res) => {

  try {

    const requests =
      await JoinRequest.find({
        projectId: req.params.projectId
      })
      .populate(
        'userId',
        'name email'
      );

    res.json(requests);

  } catch (error) {

    res.status(500).json(error);

  }

});
router.put('/accept/:id', async (req, res) => {

  try {

    const request =
      await JoinRequest.findById(
        req.params.id
      );

    if (!request) {

      return res.status(404).json({
        message: 'Request not found'
      });

    }

    const Project =
      require('../models/Project');

    const project =
      await Project.findById(
        request.projectId
      );

    const currentMembers =
      await TeamMember.countDocuments({

        projectId:
          request.projectId

      });

    if (
      currentMembers >=
      project.maxMembers
    ) {

      return res.status(400).json({

        message:
          'Team is already full'

      });

    }

    const existingMember =
      await TeamMember.findOne({

        projectId:
          request.projectId,

        userId:
          request.userId

      });

    if (!existingMember) {

      const member =
        await TeamMember.create({

          projectId:
            request.projectId,

          userId:
            request.userId

        });

      console.log(
        'Created Member:',
        member
      );

    }

    request.status = 'Approved';

    await request.save();

    res.json(request);

  } catch (error) {

    console.log(error);

    res.status(500).json(error);

  }

});

router.put('/reject/:id', async (req, res) => {

  try {

    const request =
      await JoinRequest.findById(
        req.params.id
      );

    request.status = 'Rejected';

    await request.save();

    res.json(request);

  } catch (error) {

    res.status(500).json(error);

  }

});
router.get('/user/:userId', async (req, res) => {

  try {

    const requests =
      await JoinRequest.find({

        userId:
          req.params.userId

      })
      .populate(
        'projectId',
        'title'
      );

    res.json(requests);

  } catch (error) {

    res.status(500).json(error);

  }

});
module.exports = router;