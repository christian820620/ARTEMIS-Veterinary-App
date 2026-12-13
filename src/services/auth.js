const key = "artemis.demo.session";
export function signedIn() { return sessionStorage.getItem(key) === "active"; }
export function signIn(username, password) {
  if (username !== "test" || password !== "test") return false;
  sessionStorage.setItem(key, "active");
  return true;
}
export function signOut() { sessionStorage.removeItem(key); }
