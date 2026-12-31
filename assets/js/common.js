/* Small shared helpers used by static pages. */
(function () {
  "use strict";
  window.siteUtils = window.siteUtils || {
    ready: function (callback) {
      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", callback, { once: true });
      } else {
        callback();
      }
    }
  };
}());
