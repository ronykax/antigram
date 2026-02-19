function enforceFollowing() {
  const url = new URL(window.location.href);

  if (!url.hostname.includes("instagram.com")) return;

  const onHome = url.pathname === "/" && url.searchParams.get("variant") !== "following";
  const onReels = url.pathname === "/reels" || url.pathname.startsWith("/reels/");

  if (onHome) {
    url.searchParams.set("variant", "following");
    window.location.replace(url.toString());
  } else if (onReels) {
    window.location.replace("https://www.instagram.com/?variant=following");
  }
}

function removeReelsNav() {
  const reelsIcon = document.querySelector('svg[aria-label="Reels"]');
  if (reelsIcon) {
    const link = reelsIcon.closest("a");
    if (link) link.remove();
  }
}

// Initial run
enforceFollowing();
removeReelsNav();

// Handle SPA navigation + dynamic DOM updates
let lastUrl = location.href;

new MutationObserver(() => {
  if (location.href !== lastUrl) {
    lastUrl = location.href;
    enforceFollowing();
  }
  removeReelsNav();
}).observe(document, { subtree: true, childList: true });