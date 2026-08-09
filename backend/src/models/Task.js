const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');
const User = require('./User');

const Task = sequelize.define('Task', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  title: {
    type: DataTypes.STRING(200),
    allowNull: false,
    validate: {
      notEmpty: true,
      len: [1, 200]
    }
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true,
    defaultValue: null
  },
  priority: {
    type: DataTypes.ENUM('Low', 'Medium', 'High'),
    defaultValue: 'Medium'
  },
  dueDate: {
    type: DataTypes.DATE,
    allowNull: true,
    defaultValue: null,
    validate: {
      isDate: true
    }
  },
  completed: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'Users',
      key: 'id'
    },
    onDelete: 'CASCADE'
  }
}, {
  timestamps: true,
  indexes: [
    {
      fields: ['userId', 'completed']
    },
    {
      fields: ['userId', 'dueDate']
    },
    {
      fields: ['userId', 'priority']
    },
    {
      fields: ['userId', 'createdAt']
    }
  ]
});

// Define relationships
User.hasMany(Task, { 
  foreignKey: 'userId', 
  onDelete: 'CASCADE',
  as: 'tasks'
});
Task.belongsTo(User, { 
  foreignKey: 'userId',
  as: 'user'
});

module.exports = Task;