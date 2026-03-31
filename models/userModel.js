const { prisma } = require("../config/db");

const userSelect = {
  id: true,
  name: true,
  email: true,
  role: true,
  createdAt: true,
  updatedAt: true
};

const findUserByEmail = async (email, includePassword = false) => {
  return prisma.user.findUnique({
    where: { email: email.toLowerCase() },
    select: includePassword
      ? {
          ...userSelect,
          password: true
        }
      : userSelect
  });
};

const findUserById = async (id) => {
  return prisma.user.findUnique({
    where: { id },
    select: userSelect
  });
};

const findAllUsers = async () => {
  return prisma.user.findMany({
    orderBy: {
      createdAt: "desc"
    },
    select: userSelect
  });
};

const createUser = async ({ name, email, password, role = "USER" }) => {
  return prisma.user.create({
    data: {
      name,
      email: email.toLowerCase(),
      password,
      role
    },
    select: userSelect
  });
};

const updateUserById = async (id, data) => {
  return prisma.user.update({
    where: { id },
    data,
    select: userSelect
  });
};

const deleteUserById = async (id) => {
  return prisma.user.delete({
    where: { id },
    select: userSelect
  });
};

module.exports = {
  createUser,
  deleteUserById,
  findAllUsers,
  findUserByEmail,
  findUserById,
  updateUserById,
  userSelect
};
