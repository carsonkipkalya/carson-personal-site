const inlineMode = window.matchMedia("(min-width: 760px)");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const myston = document.querySelector<HTMLElement>("[data-myston]");
const button = myston?.querySelector<HTMLButtonElement>("[data-myston-button]");
const eyes = myston?.querySelectorAll<HTMLElement>("[data-myston-eye]");
const terminal = myston?.querySelector<HTMLElement>("[data-myston-terminal]");
const ripple = myston?.querySelector<HTMLElement>("[data-myston-ripple]");

if (myston && button && eyes && terminal && ripple) {
  const desktopMessages = [
    "hi, i'm myston",
    "em is fine too",
    "i live on this site",
    "mostly i just watch",
  ];
  const launcherMessages = [
    "hi, i'm myston.",
    "em is fine too.",
    "i'm carson's pet robot.",
    "i mostly watch this place.",
    "don't worry. i'm friendly.",
  ];

  let sessionId = 0;
  let isSpeaking = false;
  let isPointerOver = false;
  let isFocused = false;
  let launcherIndex = 0;
  let launcherOpen = false;
  let activeWaitCancel: (() => void) | undefined;

  const wait = (duration: number) =>
    new Promise<void>((resolve) => {
      const timeout = window.setTimeout(() => {
        activeWaitCancel = undefined;
        resolve();
      }, duration);
      activeWaitCancel = () => {
        window.clearTimeout(timeout);
        activeWaitCancel = undefined;
        resolve();
      };
    });

  const writeMessage = async (message: string, currentSession: number) => {
    if (reducedMotion.matches) {
      if (currentSession === sessionId) terminal.textContent = message;
      return;
    }

    terminal.textContent = "";
    for (const character of message) {
      if (currentSession !== sessionId) return;
      terminal.textContent += character;
      await wait(34);
      if (currentSession !== sessionId) return;
    }
  };

  const bounce = async (currentSession: number) => {
    if (reducedMotion.matches) {
      await wait(180);
      return;
    }

    myston.classList.add("is-bouncing");
    await wait(780);
    if (currentSession !== sessionId) return;
    myston.classList.add("is-rippling");
    await wait(220);
    if (currentSession !== sessionId) return;
    myston.classList.remove("is-bouncing");
    await wait(260);
    if (currentSession !== sessionId) return;
    myston.classList.remove("is-rippling");
  };

  const hideTerminal = () => {
    myston.classList.remove("is-active");
    const currentSession = sessionId;
    window.setTimeout(() => {
      if (currentSession === sessionId) terminal.textContent = "";
    }, 220);
  };

  const cancelSequence = () => {
    sessionId += 1;
    activeWaitCancel?.();
    isSpeaking = false;
    myston.classList.remove("is-bouncing", "is-rippling");
    hideTerminal();
  };

  const playSequence = async () => {
    if (!inlineMode.matches || isSpeaking) return;

    isSpeaking = true;
    const currentSession = ++sessionId;
    myston.classList.add("is-active");
    terminal.textContent = "";

    for (const message of desktopMessages) {
      if (currentSession !== sessionId) return;
      await bounce(currentSession);
      if (currentSession !== sessionId) return;
      await writeMessage(message, currentSession);
      if (currentSession !== sessionId) return;
      await wait(560);
      if (currentSession !== sessionId) return;
    }

    isSpeaking = false;
    myston.classList.remove("is-bouncing", "is-rippling");

    if (currentSession !== sessionId) return;
    await wait(900);
    if (currentSession !== sessionId) return;
    hideTerminal();
  };

  const closeLauncher = () => {
    myston.classList.remove("is-open");
    button.setAttribute("aria-expanded", "false");
    launcherOpen = false;
  };

  const toggleLauncher = () => {
    if (launcherOpen) {
      closeLauncher();
      return;
    }

    terminal.textContent = launcherMessages[launcherIndex % launcherMessages.length] ?? "";
    launcherIndex += 1;
    myston.classList.add("is-open");
    button.setAttribute("aria-expanded", "true");
    launcherOpen = true;
  };

  const trackEyes = (event: PointerEvent) => {
    const bounds = button.getBoundingClientRect();
    const centerX = bounds.left + bounds.width / 2;
    const centerY = bounds.top + bounds.height / 2;
    const offsetX = Math.max(-1, Math.min(1, (event.clientX - centerX) / 90)) * 3;
    const offsetY = Math.max(-1, Math.min(1, (event.clientY - centerY) / 90)) * 3;

    for (const eye of eyes) {
      eye.style.transform = `translate(${offsetX}px, ${offsetY}px)`;
    }
  };

  button.addEventListener("click", () => {
    if (inlineMode.matches) {
      void playSequence();
      return;
    }
    toggleLauncher();
  });

  if (inlineMode.matches) {
    terminal.setAttribute("aria-live", "off");
  } else {
    terminal.setAttribute("aria-live", "polite");
    button.setAttribute("aria-expanded", "false");
  }

  button.addEventListener("pointerenter", () => {
    isPointerOver = true;
    if (!inlineMode.matches) return;
    void playSequence();
  });

  button.addEventListener("pointerleave", () => {
    isPointerOver = false;
    if (!inlineMode.matches || isFocused) return;
    cancelSequence();
  });

  button.addEventListener("focus", () => {
    isFocused = true;
    if (!inlineMode.matches) return;
    void playSequence();
  });

  button.addEventListener("blur", () => {
    isFocused = false;
    if (!inlineMode.matches || isPointerOver) return;
    cancelSequence();
  });

  window.addEventListener(
    "pointermove",
    (event) => {
      if (!inlineMode.matches || reducedMotion.matches) return;
      trackEyes(event);
    },
    { passive: true },
  );

  document.addEventListener("click", (event) => {
    if (launcherOpen && !myston.contains(event.target as Node)) closeLauncher();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && launcherOpen) {
      closeLauncher();
      button.focus();
    }
  });

  inlineMode.addEventListener("change", () => {
    closeLauncher();
    cancelSequence();
    myston.hidden = false;
    terminal.setAttribute("aria-live", inlineMode.matches ? "off" : "polite");
    button.removeAttribute("aria-expanded");
    if (!inlineMode.matches) button.setAttribute("aria-expanded", "false");
  });

  myston.hidden = false;
}
