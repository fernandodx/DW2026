import { reactive } from "vue";

function storedUser() {
  const value = sessionStorage.getItem("techstore-user");
  if (!value) return null;

  try {
    return JSON.parse(value);
  } catch {
    sessionStorage.removeItem("techstore-user");
    sessionStorage.removeItem("techstore-token");
    return null;
  }
}

export const auth = reactive({
  token: sessionStorage.getItem("techstore-token"),
  user: storedUser(),
  setSession(session) {
    sessionStorage.setItem("techstore-token", session.token);
    sessionStorage.setItem("techstore-user", JSON.stringify(session.user));
    this.token = session.token;
    this.user = session.user;
  },
  clear() {
    sessionStorage.removeItem("techstore-token");
    sessionStorage.removeItem("techstore-user");
    this.token = null;
    this.user = null;
  },
});
