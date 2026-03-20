const AUTH_KEY = "coursework_auth_user";

export function loginUser(email) {
  localStorage.setItem(AUTH_KEY, email);
}

export function logoutUser() {
  localStorage.removeItem(AUTH_KEY);
}

export function isAuthenticated() {
  return Boolean(localStorage.getItem(AUTH_KEY));
}

export function getCurrentUser() {
  return localStorage.getItem(AUTH_KEY);
}
