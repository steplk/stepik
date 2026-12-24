"use strict";
document.querySelectorAll(".woof-message__button").forEach(function(button) {
  button.addEventListener("click", function() {
    var message = button.closest(".woof-message");
    if (message) message.remove();
  });
});
function openSource(selector, destination) {
  document.querySelectorAll(selector).forEach(function(button) {
    button.addEventListener("click", function() { window.location.href = destination; });
  });
}
openSource(".rubricator-dropdown__toggler", "https://stepik.org/catalog");
openSource(".navbar__wishlist-btn, .course-card__bookmark", "https://stepik.org/cert/3443755?auth=login");
openSource(".course-join-button button", "https://stepik.org/course/99490");
openSource(".navbar__submenu-toggler, .page-footer .button-link", "https://stepik.org/cert/3443755?lang=en");
