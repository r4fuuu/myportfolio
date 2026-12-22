
/* MOBILE NAVIGATION */

const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", function () {
    nav.classList.toggle("open");
});

/* CLOSE MENU AFTER CLICKING A LINK */

nav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
        nav.classList.remove("open");
    });
});

/* INTERACTIVE PROJECT CARDS */

const cards = document.querySelectorAll(".card");

cards.forEach(function (card) {

    card.addEventListener("click", function () {

        cards.forEach(function (item) {
            item.classList.remove("selected");
        });

        card.classList.add("selected");

    });

    card.addEventListener("keydown", function (event) {

        if (event.key === "Enter" || event.key === " ") {

            event.preventDefault();

            card.click();

        }

    });

});

/* AUTOMATIC COPYRIGHT YEAR */

document.getElementById("year").textContent =
    new Date().getFullYear();
