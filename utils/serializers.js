const normalizeUserRole = (role) => {
  return role && role.toLowerCase() === "admin" ? "ADMIN" : "USER";
};

const normalizeTaskStatus = (status) => {
  if (!status) {
    return "PENDING";
  }

  return status.toUpperCase();
};

const sanitizeUser = (user) => {
  if (!user) {
    return null;
  }

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role.toLowerCase(),
    createdAt: user.createdAt,
    updatedAt: user.updatedAt
  };
};

const sanitizeTask = (task) => {
  if (!task) {
    return null;
  }

  return {
    id: task.id,
    title: task.title,
    description: task.description,
    status: task.status.toLowerCase(),
    userId: task.userId,
    createdAt: task.createdAt,
    updatedAt: task.updatedAt,
    user: task.user
      ? {
          id: task.user.id,
          name: task.user.name,
          email: task.user.email,
          role: task.user.role.toLowerCase()
        }
      : undefined
  };
};

module.exports = {
  normalizeTaskStatus,
  normalizeUserRole,
  sanitizeTask,
  sanitizeUser
};
