import { mutate } from "./mockDb";
import { nextId } from "./helpers";

const publicUser = ({ password: _password, ...user }) => user;

function assertUnique(db, { username, email }, ownId) {
  const others = db.users.filter((user) => user.id !== ownId);
  if (username && others.some((u) => u.username.toLowerCase() === username.toLowerCase()))
    throw new Error("This username is already taken.");
  if (others.some((u) => u.email === email)) throw new Error("This email is already registered.");
}

export const login = (username, password) =>
  mutate((db) => {
    const user = db.users.find((u) => u.username === username && u.password === password);
    if (!user) throw new Error("Invalid username or password.");
    return publicUser(user);
  });

export const signup = (details) =>
  mutate((db) => {
    assertUnique(db, details);
    const user = { ...details, id: nextId(db.users), role: "Customer" };
    db.users.push(user);
    return publicUser(user);
  });

export const updateProfile = (userId, { currentPassword, newPassword, ...details }) =>
  mutate((db) => {
    const user = db.users.find((u) => u.id === userId);
    assertUnique(db, details, userId);
    if (newPassword) {
      if (user.password !== currentPassword) throw new Error("Current password is wrong.");
      user.password = newPassword;
    }
    Object.assign(user, details);
    return publicUser(user);
  });

// Logging out empties the cart.
export const logout = (userId) =>
  mutate((db) => {
    delete db.carts[userId];
  });
