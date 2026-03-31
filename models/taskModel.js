const { prisma } = require("../config/db");

const taskSelect = {
  id: true,
  title: true,
  description: true,
  status: true,
  userId: true,
  createdAt: true,
  updatedAt: true,
  user: {
    select: {
      id: true,
      name: true,
      email: true,
      role: true
    }
  }
};

const createTask = async ({ title, description, status, userId }) => {
  return prisma.task.create({
    data: {
      title,
      description,
      status,
      userId
    },
    select: taskSelect
  });
};

const findTasks = async (user) => {
  const whereClause = user.role === "admin" ? {} : { userId: user.id };

  return prisma.task.findMany({
    where: whereClause,
    orderBy: {
      createdAt: "desc"
    },
    select: taskSelect
  });
};

const findTaskById = async (id) => {
  return prisma.task.findUnique({
    where: { id },
    select: taskSelect
  });
};

const updateTaskById = async (id, data) => {
  return prisma.task.update({
    where: { id },
    data,
    select: taskSelect
  });
};

const deleteTaskById = async (id) => {
  return prisma.task.delete({
    where: { id },
    select: taskSelect
  });
};

module.exports = {
  createTask,
  deleteTaskById,
  findTaskById,
  findTasks,
  taskSelect,
  updateTaskById
};
