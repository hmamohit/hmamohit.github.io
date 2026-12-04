document.addEventListener("DOMContentLoaded", function () {
  var headerHost = document.getElementById("site-header");
  var footerHost = document.getElementById("site-footer");

  var fileName = window.location.pathname.split("/").pop() || "index.html";
  var navItems = [
    { href: "index.html", label: "Home" },
    { href: "publications.html", label: "Publications" },
    { href: "repositories.html", label: "Repositories" },
    { href: "resume.htm", label: "Resume" },
  ];

  if (headerHost) {
    var navHtml = navItems
      .map(function (item) {
        var active = item.href === fileName;
        return (
          '<li><a class="mast-link' +
          (active ? " is-active" : "") +
          '"' +
          (active ? ' aria-current="page"' : "") +
          ' href="' +
          item.href +
          '">' +
          item.label +
          "</a></li>"
        );
      })
      .join("");

    headerHost.innerHTML =
      '<header class="mast">' +
      '<div class="container mast-bar">' +
      '<a class="mast-mark" href="index.html">Chowdhury</a>' +
      '<button class="mast-toggle" type="button" aria-expanded="false" aria-controls="mainNav">Menu</button>' +
      '<nav id="mainNav" aria-label="Main navigation"><ul class="mast-nav">' +
      navHtml +
      "</ul></nav>" +
      "</div>" +
      "</header>";

    var toggle = headerHost.querySelector(".mast-toggle");
    var nav = headerHost.querySelector("#mainNav");
    if (toggle && nav) {
      toggle.addEventListener("click", function () {
        var open = nav.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
        toggle.textContent = open ? "Close" : "Menu";
      });
    }
  }

  if (footerHost) {
    footerHost.innerHTML =
      '<footer class="colophon">' +
      '<div class="container colophon-bar">' +
      '<p>H. M. A. Mohit Chowdhury · Denton, Texas</p>' +
      '<p>© 2026</p>' +
      "</div>" +
      "</footer>";
  }
});
