const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema({

  projectId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Project'
  },

  senderId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },

  text: {
    type: String,
    required: true
  }

},
{
  timestamps: true
});

module.exports =
  mongoose.model(
    'Message',
    messageSchema
  );