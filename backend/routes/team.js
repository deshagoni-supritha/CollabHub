const express = require('express');
const TeamMember = require('../models/TeamMember');
const Project = require('../models/Project');

const router = express.Router();
const JoinRequest =
  require('../models/JoinRequest');

router.post('/join', async (req, res) => {

  try {

    const existingMember =
      await TeamMember.findOne({
        projectId: req.body.projectId,
        userId: req.body.userId
      });

    if (existingMember) {

      return res.status(400).json({
        message: 'Already joined this project'
      });

    }

    const project =
      await Project.findById(
        req.body.projectId
      );

    const currentMembers =
      await TeamMember.countDocuments({
        projectId: req.body.projectId
      });

    if (
      currentMembers >= project.maxMembers
    ) {

      return res.status(400).json({
        message: 'Team is full'
      });

    }

    const member =
      await TeamMember.create(req.body);

    res.status(201).json(member);

  } catch (error) {

    res.status(500).json(error);

  }

});

router.get('/', async (req, res) => {

  const members = await TeamMember.find();

  res.json(members);

});

router.get('/count/:userId', async (req, res) => {

  try {

    const count = await TeamMember.countDocuments({
      userId: req.params.userId
    });

    res.json({
      count
    });

  } catch (error) {

    res.status(500).json(error);

  }

});

router.get('/user/:userId', async (req, res) => {

  try {

    const members = await TeamMember.find({
      userId: req.params.userId
    });

    res.json(members);

  } catch (error) {

    res.status(500).json(error);

  }

});
router.get('/project/:projectId/count', async (req, res) => {

  try {

    const count =
      await TeamMember.countDocuments({

        projectId: req.params.projectId

      });

    res.json({
      count
    });

  } catch (error) {

    res.status(500).json(error);

  }

});
router.get('/project/:projectId', async (req, res) => {

  try {

    const members = await TeamMember.find({
      projectId: req.params.projectId
    })
    .populate(
      'userId',
      'name email'
    );

    console.log('Members:', members);

    res.json(members);

  } catch (error) {

    res.status(500).json(error);

  }

});
router.delete('/:memberId', async (req, res) => {

  try {

    const member =
      await TeamMember.findById(
        req.params.memberId
      );

    if (!member) {

      return res.status(404).json({
        message: 'Member not found'
      });

    }

    console.log(
  'Project:',
  member.projectId.toString()
);

console.log(
  'User:',
  member.userId.toString()
);

const result =
  await JoinRequest.updateMany(

    {
      projectId: member.projectId,
      userId: member.userId,
      status: 'Approved'
    },

    {
      $set: {
        status: 'Removed'
      }
    }

  );

console.log(
  'Update Result:',
  result
);

    await TeamMember.findByIdAndDelete(
      req.params.memberId
    );

    res.json({
      message:
        'Member removed successfully'
    });

  } catch (error) {

    res.status(500).json(error);

  }

});
module.exports = router;