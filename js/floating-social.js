/**
 * FindHouses India — Reusable Floating Vertical Social Media Bar
 * Sample links shown below; replace profile URLs once live accounts are active.
 */
(function () {
  "use strict";

  var DEFAULT_LINKS = {
    instagram: "https://www.instagram.com/", // Sample Instagram link for FindHouses India
    facebook: "https://www.facebook.com/",   // Sample Facebook link for FindHouses India
    x: "https://x.com/",                     // Sample X profile link for FindHouses India
    whatsapp: "https://wa.me/919676711616",  // Sample WhatsApp real estate helpline (+91 96767 11616)
    youtube: "https://www.youtube.com/",     // Sample YouTube property tours link
    google: "https://www.google.com/maps/search/?api=1&query=Hyderabad+Real+Estate+India", // Sample Google Business link
    phone: "tel:+919676711616"               // Direct call to sample helpline +91 96767 11616
  };

  var CUSTOM_LINKS = window.FINDHOUSES_SOCIAL_LINKS || {};

  var ITEMS = [
    {
      id: "instagram",
      label: "Instagram",
      ariaLabel: "Visit FindHouses India on Instagram",
      href: CUSTOM_LINKS.instagram || DEFAULT_LINKS.instagram,
      external: true,
      svg:
        '<svg class="bs-floating-social__icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
        '<path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 2A3.75 3.75 0 0 0 4 7.75v8.5A3.75 3.75 0 0 0 7.75 20h8.5A3.75 3.75 0 0 0 20 16.25v-8.5A3.75 3.75 0 0 0 16.25 4h-8.5zm8.75 1.75a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"/>' +
        "</svg>"
    },
    {
      id: "facebook",
      label: "Facebook",
      ariaLabel: "Visit FindHouses India on Facebook",
      href: CUSTOM_LINKS.facebook || DEFAULT_LINKS.facebook,
      external: true,
      svg:
        '<svg class="bs-floating-social__icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
        '<path d="M13.5 21v-7.5h2.52l.38-2.92H13.5V8.72c0-.85.24-1.42 1.45-1.42h1.55V4.68c-.27-.04-1.19-.12-2.26-.12-2.24 0-3.77 1.37-3.77 3.88v2.14H8v2.92h2.47V21h3.03z"/>' +
        "</svg>"
    },
    {
      id: "x",
      label: "X (Twitter)",
      ariaLabel: "Visit FindHouses India on X",
      href: CUSTOM_LINKS.x || DEFAULT_LINKS.x,
      external: true,
      svg:
        '<svg class="bs-floating-social__icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
        '<path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>' +
        "</svg>"
    },
    {
      id: "whatsapp",
      label: "WhatsApp",
      ariaLabel: "Chat with FindHouses India on WhatsApp",
      href: CUSTOM_LINKS.whatsapp || DEFAULT_LINKS.whatsapp,
      external: true,
      svg:
        '<svg class="bs-floating-social__icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
        '<path d="M12.04 2a9.94 9.94 0 0 0-8.57 14.98L2 22l5.18-1.36A9.94 9.94 0 1 0 12.04 2zm0 18.14a8.18 8.18 0 0 1-4.17-1.14l-.3-.18-3.07.81.82-2.99-.2-.31a8.2 8.2 0 1 1 7.02 3.81zm4.5-6.13c-.25-.12-1.46-.72-1.69-.8-.22-.08-.39-.12-.55.12-.17.25-.63.8-.78.97-.14.17-.29.19-.54.06-.25-.12-1.04-.38-1.99-1.22-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.55-1.33-.76-1.83-.2-.48-.4-.41-.55-.42h-.47c-.16 0-.43.06-.66.31-.23.25-.87.85-.87 2.06s.89 2.39 1.01 2.55c.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.46-.6 1.67-1.17.21-.58.21-1.07.14-1.17-.06-.11-.23-.17-.47-.29z"/>' +
        "</svg>"
    },
    {
      id: "youtube",
      label: "YouTube",
      ariaLabel: "Watch FindHouses India Property Tours on YouTube",
      href: CUSTOM_LINKS.youtube || DEFAULT_LINKS.youtube,
      external: true,
      svg:
        '<svg class="bs-floating-social__icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
        '<path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>' +
        "</svg>"
    },
    {
      id: "google",
      label: "Google",
      ariaLabel: "View FindHouses India on Google",
      href: CUSTOM_LINKS.google || DEFAULT_LINKS.google,
      external: true,
      svg:
        '<svg class="bs-floating-social__icon" viewBox="0 0 24 24" aria-hidden="true">' +
        '<path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1z"/>' +
        '<path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>' +
        '<path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>' +
        '<path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>' +
        "</svg>"
    },
    {
      id: "phone",
      label: "Call +91 96767 11616",
      ariaLabel: "Call FindHouses India at +91 96767 11616",
      href: CUSTOM_LINKS.phone || DEFAULT_LINKS.phone,
      external: false,
      svg:
        '<svg class="bs-floating-social__icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
        '<path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z"/>' +
        "</svg>"
    }
  ];

  function mountFloatingSocialBar() {
    if (!document.body || document.querySelector(".bs-floating-social")) {
      return;
    }

    var nav = document.createElement("nav");
    nav.className = "bs-floating-social";
    nav.setAttribute("aria-label", "Social Media and Property Helpline");

    ITEMS.forEach(function (item) {
      var link = document.createElement("a");
      link.className =
        "bs-floating-social__item bs-floating-social__item--" + item.id;
      link.href = item.href;
      link.setAttribute("aria-label", item.ariaLabel);

      if (item.external) {
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      }

      link.innerHTML =
        item.svg +
        '<span class="bs-floating-social__tooltip" aria-hidden="true">' +
        item.label +
        "</span>";

      nav.appendChild(link);
    });

    document.body.appendChild(nav);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountFloatingSocialBar);
  } else {
    mountFloatingSocialBar();
  }
})();
