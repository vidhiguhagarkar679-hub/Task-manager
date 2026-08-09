const Task = require('../models/Task');
const { validationResult } = require('express-validator');
const { Op } = require('sequelize');

// @desc    Create task
// @route   POST /api/tasks
// @access  Private
const createTask = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    const { title, description, priority, dueDate } = req.body;

    const task = await Task.create({
      title,
      description: description || null,
      priority: priority || 'Medium',
      dueDate: dueDate || null,
      userId: req.user.id
    });

    res.status(201).json({
      success: true,
      task
    });
  } catch (error) {
    console.error('Create Task Error:', error);
    res.status(500).json({
      success: false,
      message: 'Server Error'
    });
  }
};

// @desc    Get all tasks
// @route   GET /api/tasks
// @access  Private
const getTasks = async (req, res) => {
  try {
    const { 
      status, 
      search, 
      sortBy = 'createdAt', 
      sortOrder = 'DESC' 
    } = req.query;

    const whereClause = { userId: req.user.id };

    if (status === 'completed') {
      whereClause.completed = true;
    } else if (status === 'pending') {
      whereClause.completed = false;
    }

    if (search) {
      whereClause[Op.or] = [
        { title: { [Op.like]: `%${search}%` } },
        { description: { [Op.like]: `%${search}%` } }
      ];
    }

    let order = [];
    const validSortFields = ['createdAt', 'priority', 'dueDate'];
    const sortField = validSortFields.includes(sortBy) ? sortBy : 'createdAt';
    const sortDirection = sortOrder.toUpperCase() === 'ASC' ? 'ASC' : 'DESC';
    
    if (sortField === 'priority') {
      // Custom sorting for enum
      order = [
        [sequelize.literal(`FIELD(priority, 'High', 'Medium', 'Low')`), sortDirection]
      ];
    } else {
      order = [[sortField, sortDirection]];
    }

    const tasks = await Task.findAll({
      where: whereClause,
      order: order
    });

    res.status(200).json({
      success: true,
      count: tasks.length,
      tasks
    });
  } catch (error) {
    console.error('Get Tasks Error:', error);
    res.status(500).json({
      success: false,
      message: 'Server Error'
    });
  }
};

// @desc    Get single task
// @route   GET /api/tasks/:id
// @access  Private
const getTask = async (req, res) => {
  try {
    const task = await Task.findOne({
      where: {
        id: req.params.id,
        userId: req.user.id
      }
    });

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      });
    }

    res.status(200).json({
      success: true,
      task
    });
  } catch (error) {
    console.error('Get Task Error:', error);
    res.status(500).json({
      success: false,
      message: 'Server Error'
    });
  }
};

// @desc    Update task
// @route   PUT /api/tasks/:id
// @access  Private
const updateTask = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    const task = await Task.findOne({
      where: {
        id: req.params.id,
        userId: req.user.id
      }
    });

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      });
    }

    const { title, description, priority, dueDate, completed } = req.body;

    await task.update({
      title: title || task.title,
      description: description !== undefined ? description : task.description,
      priority: priority || task.priority,
      dueDate: dueDate !== undefined ? dueDate : task.dueDate,
      completed: completed !== undefined ? completed : task.completed
    });

    res.status(200).json({
      success: true,
      task
    });
  } catch (error) {
    console.error('Update Task Error:', error);
    res.status(500).json({
      success: false,
      message: 'Server Error'
    });
  }
};

// @desc    Delete task
// @route   DELETE /api/tasks/:id
// @access  Private
const deleteTask = async (req, res) => {
  try {
    const task = await Task.findOne({
      where: {
        id: req.params.id,
        userId: req.user.id
      }
    });

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      });
    }

    await task.destroy();

    res.status(200).json({
      success: true,
      message: 'Task deleted successfully'
    });
  } catch (error) {
    console.error('Delete Task Error:', error);
    res.status(500).json({
      success: false,
      message: 'Server Error'
    });
  }
};

// @desc    Toggle task completion
// @route   PATCH /api/tasks/:id/toggle
// @access  Private
const toggleTaskCompletion = async (req, res) => {
  try {
    const task = await Task.findOne({
      where: {
        id: req.params.id,
        userId: req.user.id
      }
    });

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      });
    }

    await task.update({
      completed: !task.completed
    });

    res.status(200).json({
      success: true,
      task
    });
  } catch (error) {
    console.error('Toggle Task Error:', error);
    res.status(500).json({
      success: false,
      message: 'Server Error'
    });
  }
};

// @desc    Delete all completed tasks
// @route   DELETE /api/tasks/completed
// @access  Private
const deleteCompletedTasks = async (req, res) => {
  try {
    const result = await Task.destroy({
      where: {
        userId: req.user.id,
        completed: true
      }
    });

    res.status(200).json({
      success: true,
      message: `${result} completed task${result !== 1 ? 's' : ''} deleted successfully`,
      deletedCount: result
    });
  } catch (error) {
    console.error('Delete Completed Tasks Error:', error);
    res.status(500).json({
      success: false,
      message: 'Server Error'
    });
  }
};

// @desc    Get task statistics
// @route   GET /api/tasks/stats
// @access  Private
const getTaskStats = async (req, res) => {
  try {
    const userId = req.user.id;

    const allTasks = await Task.findAll({
      where: { userId }
    });

    const total = allTasks.length;
    const completed = allTasks.filter(task => task.completed).length;
    const pending = total - completed;
    
    const now = new Date();
    const overdue = allTasks.filter(task => {
      return !task.completed && task.dueDate && new Date(task.dueDate) < now;
    }).length;

    res.status(200).json({
      success: true,
      stats: {
        total,
        completed,
        pending,
        overdue
      }
    });
  } catch (error) {
    console.error('Get Stats Error:', error);
    res.status(500).json({
      success: false,
      message: 'Server Error'
    });
  }
};

module.exports = {
  createTask,
  getTasks,
  getTask,
  updateTask,
  deleteTask,
  toggleTaskCompletion,
  deleteCompletedTasks,
  getTaskStats
};