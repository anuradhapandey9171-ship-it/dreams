
/* ===============================
   DREAMNEST REAL ESTATE
   Complete JavaScript
================================ */


/* ===============================
   SEARCH PROPERTIES
================================ */

function searchProperties() {

    let locationInput = document
        .getElementById("searchLocation")
        .value
        .toLowerCase()
        .trim();

    let propertyType = document
        .getElementById("searchType")
        .value;

    let priceRange = document
        .getElementById("searchPrice")
        .value;

    let properties = document.querySelectorAll(".property-item");

    let found = 0;

    properties.forEach(function(property) {

        let location = property
            .getAttribute("data-location")
            .toLowerCase();

        let category = property
            .getAttribute("data-category");

        let price = Number(
            property.getAttribute("data-price")
        );

        let locationMatch =
            location.includes(locationInput);

        let categoryMatch =
            propertyType === "all" ||
            category === propertyType;

        let priceMatch = true;

        if (priceRange !== "all") {

            let range = priceRange.split("-");

            let minPrice = Number(range[0]);
            let maxPrice = Number(range[1]);

            priceMatch =
                price >= minPrice &&
                price <= maxPrice;

        }

        if (
            locationMatch &&
            categoryMatch &&
            priceMatch
        ) {

            property.classList.remove("hidden");
            found++;

        } else {

            property.classList.add("hidden");

        }

    });

    showNoProperties(found);

    document
        .getElementById("properties")
        .scrollIntoView({
            behavior: "smooth"
        });

}


/* ===============================
   CATEGORY FILTER
================================ */

function filterCategory(category) {

    let properties = document.querySelectorAll(".property-item");

    let found = 0;

    properties.forEach(function(property) {

        let propertyCategory =
            property.getAttribute("data-category");

        if (
            category === "all" ||
            propertyCategory === category
        ) {

            property.classList.remove("hidden");
            found++;

        } else {

            property.classList.add("hidden");

        }

    });

    showNoProperties(found);

    document
        .getElementById("properties")
        .scrollIntoView({
            behavior: "smooth"
        });

}


/* ===============================
   NO PROPERTY MESSAGE
================================ */

function showNoProperties(found) {

    let message = document.getElementById("noProperties");

    if (found === 0) {

        message.classList.remove("d-none");

    } else {

        message.classList.add("d-none");

    }

}


/* ===============================
   FAVORITE PROPERTY
================================ */

function toggleFavorite(button) {

    button.classList.toggle("active");

    let icon = button.querySelector("i");

    if (button.classList.contains("active")) {

        icon.classList.remove("bi-heart");
        icon.classList.add("bi-heart-fill");

    } else {

        icon.classList.remove("bi-heart-fill");
        icon.classList.add("bi-heart");

    }

}


/* ===============================
   PROPERTY DETAILS MODAL
================================ */

function viewProperty(
    title,
    price,
    location,
    description
) {

    document.getElementById("modalTitle").textContent =
        title;

    document.getElementById("modalPrice").textContent =
        price;

    document.getElementById("modalLocation").textContent =
        location;

    document.getElementById("modalDescription").textContent =
        description;

    let modalElement = document.getElementById("propertyModal");

    let propertyModal = new bootstrap.Modal(modalElement);

    propertyModal.show();

}


/* ===============================
   CONTACT FORM
================================ */

document
    .getElementById("contactForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        let name = document
            .getElementById("contactName")
            .value;

        let email = document
            .getElementById("contactEmail")
            .value;

        let phone = document
            .getElementById("contactPhone")
            .value;

        let interest = document
            .getElementById("contactInterest")
            .value;

        let message = document
            .getElementById("contactMessage")
            .value;

        alert(
            "Thank you, " + name +
            "!\n\nYour enquiry has been submitted." +
            "\n\nEmail: " + email +
            "\nPhone: " + phone +
            "\nInterested In: " + interest +
            "\nMessage: " + message
        );

        this.reset();

    });


/* ===============================
   NEWSLETTER
================================ */

document
    .getElementById("newsletterForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        let email = document
            .getElementById("newsletterEmail")
            .value;

        alert(
            "Thank you for subscribing!\n\n" +
            "Your email: " + email
        );

        this.reset();

    });


/* ===============================
   CURRENT YEAR
================================ */

document.getElementById("currentYear").textContent =
    new Date().getFullYear();


/* ===============================
   NAVBAR ACTIVE LINK
================================ */

let navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.forEach(function(item) {

            item.classList.remove("active");

        });

        this.classList.add("active");

    });

});


/* ===============================
   WEBSITE LOADED
================================ */

console.log("DreamNest Website Loaded Successfully!");
