"use client";

import { useEffect } from "react";

const WIDGET_ID = "20d16252-955a-4562-865e-a85051351a0a";
const DISMISSED_KEY = `quozira-connect-welcome:${WIDGET_ID}`;

const PRESENTATION_STYLES = `
  :host{font-family:Arial,sans-serif;color:#102d50}
  .launcher{right:24px!important;bottom:24px!important;width:64px!important;height:64px!important;padding:0!important;display:grid!important;place-items:center!important;border:1px solid rgba(22,184,176,.9)!important;border-radius:50%!important;background:#102d50!important;color:#fff!important;font-size:0!important;line-height:1!important;box-shadow:0 8px 26px rgba(16,45,80,.28),0 0 0 5px rgba(22,184,176,.13)!important;transition:transform .2s ease,box-shadow .2s ease!important;animation:qz-breathe 3.2s ease-in-out infinite!important}
  .launcher:hover{transform:translateY(-2px)!important;box-shadow:0 10px 30px rgba(16,45,80,.32),0 0 0 7px rgba(22,184,176,.17)!important}
  .launcher:focus-visible,.welcome button:focus-visible{outline:3px solid #16b8b0!important;outline-offset:3px!important}
  .launcher svg{width:29px;height:29px}
  .launcher[aria-expanded="false"]::after{content:"";position:absolute;top:3px;right:4px;width:12px;height:12px;border:2px solid #fff;border-radius:50%;background:#16b8b0}
  .panel{right:24px!important;bottom:100px!important;width:min(380px,calc(100vw - 32px))!important;height:min(560px,calc(100vh - 128px))!important;border:1px solid #dce5ed!important;border-radius:20px!important;background:#fff!important;box-shadow:0 18px 54px rgba(16,45,80,.24)!important}
  .header{padding:20px!important;background:#102d50!important}
  .title{font-size:17px!important;letter-spacing:.01em}
  .intro{color:#e2f5f4!important}
  .messages{padding:16px!important;background:#f3f6fa!important}
  .message{border-radius:14px!important}
  .visitor{background:#16b8b0!important;color:#102d50!important;border-bottom-right-radius:5px!important}
  .agent{border-color:#dce5ed!important;color:#102d50!important;border-bottom-left-radius:5px!important}
  .notice{padding:10px 14px!important;color:#526477!important}
  .form{gap:9px!important;padding:12px!important;border-color:#e5ebf1!important}
  .form input,.form textarea{border-color:#cbd7e2!important;border-radius:9px!important;font:14px Arial,sans-serif!important}
  .form input:focus,.form textarea:focus{outline:2px solid #16b8b0!important;outline-offset:1px}
  .send{min-height:44px!important;border-radius:9px!important;background:#102d50!important;transition:background .18s ease,transform .18s ease!important}
  .send:hover{background:#16446f!important;transform:translateY(-1px)}
  .welcome{position:fixed;right:104px;bottom:30px;z-index:2147483000;width:min(290px,calc(100vw - 130px));padding:15px 40px 15px 17px;border:1px solid rgba(22,184,176,.32);border-radius:16px;background:#fff;box-shadow:0 12px 34px rgba(16,45,80,.2);animation:qz-welcome-in .42s cubic-bezier(.2,.8,.2,1) both}
  .welcome[hidden]{display:none}
  .welcome-open{display:flex;width:100%;flex-direction:column;gap:4px;padding:0;border:0;background:transparent;color:#102d50;text-align:left;cursor:pointer}
  .welcome-title{font-size:15px;font-weight:700}
  .welcome-copy{font-size:13px;line-height:1.45;color:#526477}
  .welcome-close{position:absolute;top:7px;right:8px;display:grid;width:27px;height:27px;place-items:center;padding:0;border:0;border-radius:50%;background:transparent;color:#526477;font:22px/1 Arial,sans-serif;cursor:pointer}
  .welcome-close:hover{background:#f3f6fa;color:#102d50}
  @keyframes qz-breathe{0%,100%{box-shadow:0 8px 26px rgba(16,45,80,.28),0 0 0 4px rgba(22,184,176,.1)}50%{box-shadow:0 8px 28px rgba(16,45,80,.3),0 0 0 7px rgba(22,184,176,.16)}}
  @keyframes qz-welcome-in{from{opacity:0;transform:translate(8px,8px) scale(.98)}to{opacity:1;transform:translate(0) scale(1)}}
  @media(max-width:600px){.launcher{right:16px!important;bottom:16px!important;width:58px!important;height:58px!important}.panel{right:8px!important;bottom:84px!important;width:calc(100vw - 16px)!important;height:min(560px,calc(100vh - 100px))!important}.welcome{right:84px;bottom:22px;width:calc(100vw - 110px);padding:12px 34px 12px 13px}.welcome-title{font-size:14px}.welcome-copy{font-size:12px}}
  @media(prefers-reduced-motion:reduce){.launcher,.welcome{animation:none!important;transition:none!important}.send{transition:none!important}}
`;

export default function QuoziraConnectPresentation() {
  useEffect(() => {
    let cancelled = false;
    let welcomeTimer = 0;
    let hasDismissed = false;

    function isDismissed() {
      if (hasDismissed) return true;
      try {
        return window.sessionStorage.getItem(DISMISSED_KEY) === "true";
      } catch (error) {
        console.warn("Chat invitation session storage is unavailable:", error);
        return false;
      }
    }

    function dismiss(welcome: HTMLElement) {
      hasDismissed = true;
      welcome.hidden = true;
      try {
        window.sessionStorage.setItem(DISMISSED_KEY, "true");
      } catch (error) {
        console.warn("Could not save chat invitation state:", error);
      }
    }

    function enhanceWidget() {
      if (cancelled) return;

      const host = document.getElementById(`quozira-connect-${WIDGET_ID}`);
      const shadow = host?.shadowRoot;
      const launcher = shadow?.querySelector<HTMLButtonElement>(".launcher");
      const panel = shadow?.querySelector<HTMLElement>(".panel");
      if (!shadow || !launcher || !panel) return;

      if (shadow.getElementById("quozira-connect-presentation")) {
        observer?.disconnect();
        return;
      }

      const style = document.createElement("style");
      style.id = "quozira-connect-presentation";
      style.textContent = PRESENTATION_STYLES;
      shadow.append(style);

      const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      icon.setAttribute("viewBox", "0 0 24 24");
      icon.setAttribute("fill", "none");
      icon.setAttribute("stroke", "currentColor");
      icon.setAttribute("stroke-width", "1.8");
      icon.setAttribute("stroke-linecap", "round");
      icon.setAttribute("stroke-linejoin", "round");
      icon.setAttribute("aria-hidden", "true");
      const iconPath = document.createElementNS(
        "http://www.w3.org/2000/svg",
        "path",
      );
      iconPath.setAttribute(
        "d",
        "M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8z",
      );
      icon.append(iconPath);
      launcher.replaceChildren(icon);
      launcher.setAttribute("aria-label", "Open chat with QUOZIRA");

      const welcome = document.createElement("div");
      welcome.id = "quozira-connect-welcome";
      welcome.className = "welcome";
      welcome.hidden = true;
      const openButton = document.createElement("button");
      openButton.type = "button";
      openButton.className = "welcome-open";
      const title = document.createElement("span");
      title.className = "welcome-title";
      title.textContent = "Chat with us!";
      const copy = document.createElement("span");
      copy.className = "welcome-copy";
      copy.textContent = "Hello! 👋 Need help? Our team is here for you.";
      openButton.append(title, copy);
      const closeButton = document.createElement("button");
      closeButton.type = "button";
      closeButton.className = "welcome-close";
      closeButton.setAttribute("aria-label", "Close chat invitation");
      closeButton.textContent = "×";
      welcome.append(openButton, closeButton);
      shadow.append(welcome);

      launcher.addEventListener("click", () => {
        dismiss(welcome);
        launcher.setAttribute(
          "aria-label",
          launcher.getAttribute("aria-expanded") === "true"
            ? "Close chat with QUOZIRA"
            : "Open chat with QUOZIRA",
        );
      });
      openButton.addEventListener("click", () => {
        dismiss(welcome);
        launcher.click();
      });
      closeButton.addEventListener("click", (event) => {
        event.stopPropagation();
        dismiss(welcome);
      });

      if (!isDismissed()) {
        welcomeTimer = window.setTimeout(() => {
          if (!cancelled && !isDismissed()) welcome.hidden = false;
        }, 2500);
      }

      observer.disconnect();
    }

    const observer = new MutationObserver(enhanceWidget);
    observer.observe(document.documentElement, { childList: true, subtree: true });
    enhanceWidget();

    return () => {
      cancelled = true;
      window.clearTimeout(welcomeTimer);
      observer?.disconnect();
    };
  }, []);

  return null;
}
