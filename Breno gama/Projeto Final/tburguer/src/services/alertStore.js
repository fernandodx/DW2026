import { reactive } from "vue";

let autoCloseTimer = null;

export const alertState = reactive({
  visible: false,
  type: "info", // "success" | "info" | "warning" | "error"
  title: "",
  message: "",
  items: [],
});

export function showAlert({
  type = "info",
  title = "",
  message = "",
  items = [],
  duration = 5000,
}) {
  if (autoCloseTimer) {
    clearTimeout(autoCloseTimer);
    autoCloseTimer = null;
  }

  alertState.type = type;
  alertState.title = title;
  alertState.message = message;
  alertState.items = Array.isArray(items) ? items : [];
  alertState.visible = true;

  if (duration > 0) {
    autoCloseTimer = setTimeout(() => {
      clearAlert();
    }, duration);
  }
}

export function clearAlert() {
  if (autoCloseTimer) {
    clearTimeout(autoCloseTimer);
    autoCloseTimer = null;
  }
  alertState.visible = false;
  alertState.title = "";
  alertState.message = "";
  alertState.items = [];
}
