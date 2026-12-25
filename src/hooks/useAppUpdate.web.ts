import { useEffect, useState } from "react";

/** Set by the service worker script in public/index.html. */
const UPDATE_EVENT = "app-update-ready";
type UpdateWindow = Window & { __appUpdateReady?: boolean };

const isUpdateReady = () => !!(window as UpdateWindow).__appUpdateReady;

/** Installed apps can stay open for days, so ask for a new version on every return. */
async function checkForUpdate() {
  try {
    const registration = await navigator.serviceWorker?.getRegistration();
    await registration?.update();
  } catch {
    // Offline or server unreachable: the next return checks again
  }
}

/**
 * `visible` once a new version is installed and only needs a reload to show.
 * Dismissing hides it until the next return, so nobody stays on an old version.
 */
export function useAppUpdate() {
  const [visible, setVisible] = useState(isUpdateReady);

  useEffect(() => {
    const onReady = () => setVisible(true);
    const onVisibilityChange = () => {
      if (document.visibilityState !== "visible") return;
      if (isUpdateReady()) onReady();
      else checkForUpdate();
    };

    if (isUpdateReady()) onReady();
    window.addEventListener(UPDATE_EVENT, onReady);
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      window.removeEventListener(UPDATE_EVENT, onReady);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  return { visible, dismiss: () => setVisible(false) };
}
