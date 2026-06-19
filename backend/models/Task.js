const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true
    },

    status: {
      type: String,
      default: 'Pending'
    },

    projectId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Project'
    },

    assignedUser: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('Task', taskSchema);