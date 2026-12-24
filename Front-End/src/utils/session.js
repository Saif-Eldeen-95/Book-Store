// The database stores 'Admin' / 'Customer', the signup form sends lowercase.
export const homePath = (user) =>
  user.role?.toLowerCase() === "admin" ? "/admin" : "/customer";

export function loadUser() {
  try {
    return JSON.parse(sessionStorage.getItem("user"));
  } catch {
    return null;
  }
}

export const saveUser = (user) => sessionStorage.setItem("user", JSON.stringify(user));

export const clearUser = () => sessionStorage.removeItem("user");
