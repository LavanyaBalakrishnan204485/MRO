export const auth = {
  isAuthenticated: false,
  login(callback: () => void) {
    auth.isAuthenticated = true;
    setTimeout(callback, 100); // mimic async
  },
  logout(callback: () => void) {
    auth.isAuthenticated = false;
    setTimeout(callback, 100);
  }
};