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

module.exports = {
  createUser,
  findUserByEmail,
  findUserById,
  userSelect
};
