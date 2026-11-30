
const params = new URLSearchParams(window.location.search);

let reviewCount = Number(localStorage.getItem("reviewCount")) || 0;

const validProducts = [
    "fc-1888",
    "fc-2050",
    "fs-1987",
    "ac-2000",
    "jj-1969"
];

const validRatings = ["1", "2", "3", "4", "5"];

if (
    validProducts.includes(params.get("product")) &&
    validRatings.includes(params.get("rating")) &&
    params.get("installation")
) {
    reviewCount++;

    localStorage.setItem("reviewCount", reviewCount);
} else {
    document.querySelector("#confirmation-message").textContent =
        "No Review Submitted";

    document.querySelector("#review-message").textContent =
        "Please complete the product review form first.";
}

document.querySelector("#review-count").textContent = reviewCount;

const currentYear = document.querySelector("#currentyear");
currentYear.textContent = new Date().getFullYear();

const lastModified = document.querySelector("#lastModified");
lastModified.textContent = `Last Modification: ${document.lastModified}`;