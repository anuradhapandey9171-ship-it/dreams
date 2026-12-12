
/* =================================
   DREAMNEST REAL ESTATE
   Updated Complete JavaScript
================================= */


/* =================================
   SEARCH PROPERTIES
================================= */

function searchProperties() {

    let locationInput = document.getElementById("searchLocation").value.toLowerCase().trim();

    let propertyType = document.getElementById("searchType").value;

    let priceRange = document.getElementById("searchPrice").value;

    let properties = document.querySelectorAll(".property-item");

    let found = 0;

    properties.forEach(function(property) {

        let location = property.getAttribute("data-location").toLowerCase();
        let category = property.getAttribute("data-category");
        let price = Number(property.getAttribute("data-price"));

        let isRent = property.querySelector(".property-badge")?.textContent.trim() === "For Rent";

        let locationMatch = location.includes(locationInput);

        let categoryMatch = propertyType === "all" || category === propertyType;

        let priceMatch = true;

        // Price filter applies only to sale properties
        if (priceRange !== "all") {

            if (isRent) {
                priceMatch = false;
            } else {

                let range = priceRange.split("-");

                let minPrice = Number(range[0]);
                let maxPrice = Number(range[1]);

                priceMatch = price >= minPrice && price <= maxPrice;

            }
        }

        if (locationMatch && categoryMatch && priceMatch) {

            property.classList.remove("hidden");
            found++;

        } else {

            property.classList.add("hidden");

        }

    });

    showNoProperties(found);

    document.getElementById("properties").scrollIntoView({
        behavior: "smooth"
    });

}


/* =================================
   CATEGORY FILTER
================================= */

function filterCategory(category) {

    let properties = document.querySelectorAll(".property-item");

    let found = 0;

    properties.forEach(function(property) {

        let propertyCategory = property.getAttribute("data-category");

        if (category === "all" || propertyCategory === category) {

            property.classList.remove("hidden");
            found++;

        } else {

            property.classList.add("hidden");

        }

    });

    showNoProperties(found);

    document.getElementById("properties").scrollIntoView({
        behavior: "smooth"
    });

}


/* =================================
   NO PROPERTY MESSAGE
================================= */

function showNoProperties(found) {

    let message = document.getElementById("noProperties");

    if (!message) return;

    if (found === 0) {
        message.classList.remove("d-none");
    } else {
        message.classList.add("d-none");
    }

}


/* =================================
   FAVORITE PROPERTY
================================= */

function toggleFavorite(button) {

    button.classList.toggle("active");

    let icon = button.querySelector("i");

    if (!icon) return;

    if (button.classList.contains("active")) {

        icon.classList.remove("bi-heart");
        icon.classList.add("bi-heart-fill");

    } else {

        icon.classList.remove("bi-heart-fill");
        icon.classList.add("bi-heart");

    }

}


/* =================================
   PROPERTY DETAILS MODAL
================================= */

function viewProperty(title, price, location, description) {

    let modalElement = document.getElementById("propertyModal");

    if (!modalElement) {
        alert(title + "\n" + price + "\n" + location + "\n" + description);
        return;
    }

    document.getElementById("modalTitle").textContent = title;
    document.getElementById("modalPrice").textContent = price;
    document.getElementById("modalLocation").textContent = location;
    document.getElementById("modalDescription").textContent = description;

    let propertyModal = new bootstrap.Modal(modalElement);

    propertyModal.show();

}


/* =================================
   CURRENT YEAR
================================= */

let yearElement = document.getElementById("currentYear");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


/* =================================
   NAVBAR ACTIVE LINK
================================= */

let navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.forEach(function(item) {
            item.classList.remove("active");
        });

        this.classList.add("active");

    });

});


/* =================================
   BACK TO TOP BUTTON
================================= */

const backToTop = document.getElementById("backToTop");

if (backToTop) {

    window.addEventListener("scroll", function() {

        if (window.scrollY > 300) {
            backToTop.style.display = "flex";
        } else {
            backToTop.style.display = "none";
        }

    });

    backToTop.addEventListener("click", function() {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


/* =================================
   WEBSITE LOADED
================================= */

console.log("DreamNest Website Loaded Successfully!");
