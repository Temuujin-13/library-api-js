export const users = [
  {
    id: 1,
    name: "Temuujin",
    email: "temuujin@example.com",
    role: "ADMIN",
    password: "hashed_password_1",
  },
  {
    id: 2,
    name: "Saraa",
    email: "saraa@example.com",
    role: "USER",
    password: "hashed_password_2",
  },
  {
    id: 3,
    name: "Bold",
    email: "bold@example.com",
    role: "USER",
    password: "hashed_password_3",
  },
  {
    id: 4,
    name: "Nomin",
    email: "nomin@example.com",
    role: "ADMIN",
    password: "hashed_password_4",
  },
];

export function findUserById(id) {
  return users.find((user) => user.id === id);
}

export function findByEmail(email) {
  return users.find(
    (user) => user.email.toLowerCase() === email.toLowerCase()
  );
}

export function countAdmins() {
  return users.filter((user) => user.role === "ADMIN").length;
}