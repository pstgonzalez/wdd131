const hamButton = document.querySelector("#menu");
const navigation = document.querySelector(".navigation");

hamButton.addEventListener("click", () => {
    navigation.classList.toggle("open");
    hamButton.classList.toggle("open");

    hamButton.setAttribute(
        "aria-expanded",
        hamButton.classList.contains("open")
    );

    hamButton.textContent = hamButton.classList.contains("open") ? "✕" : "☰";
});

const currentYear = document.querySelector("#currentyear");
currentYear.textContent = new Date().getFullYear();

const lastModified = document.querySelector("#lastModified");
lastModified.textContent = `Last Modified: ${document.lastModified}`;

const temples = [
    {
        templeName: "Aba Nigeria",
        location: "Aba, Nigeria",
        dedicated: "2005, August, 7",
        area: 11500,
        imageUrl: "images/aba_nigeria_temple.webp"
    },
    {
        templeName: "Manti Utah",
        location: "Manti, Utah, United States",
        dedicated: "1888, May, 21",
        area: 74792,
        imageUrl: "images/manti_temple_lds.webp"
    },
    {
        templeName: "Payson Utah",
        location: "Payson, Utah, United States",
        dedicated: "2015, June, 7",
        area: 96630,
        imageUrl: "images/payson_utah_temple.webp"
    },
    {
        templeName: "Yigo Guam",
        location: "Yigo, Guam",
        dedicated: "2020, May, 2",
        area: 6861,
        imageUrl: "images/yigo_guam_temple.webp"
    },
    {
        templeName: "Washington D.C.",
        location: "Kensington, Maryland, United States",
        dedicated: "1974, November, 19",
        area: 156558,
        imageUrl: "images/washington_dc_temple.webp"
    },
    {
        templeName: "Lima Perú",
        location: "Lima, Perú",
        dedicated: "1986, January, 10",
        area: 9600,
        imageUrl: "images/lima_peru_temple.webp"
    },
    {
        templeName: "Mexico City Mexico",
        location: "Mexico City, Mexico",
        dedicated: "1983, December, 2",
        area: 116642,
        imageUrl: "images/mexico_city_temple.webp"
    },
    {
        templeName: "Santiago Chile",
        location: "Santiago, Chile",
        dedicated: "1983, September, 15",
        area: 20831,
        imageUrl: "images/santiago_chile_temple.webp"
    },
    {
        templeName: "Concepción Chile",
        location: "Concepción, Chile",
        dedicated: "2018, October, 28",
        area: 23095,
        imageUrl: "images/concepcion_chile_temple.webp"
    },
    {
        templeName: "Antofagasta Chile",
        location: "Antofagasta, Chile",
        dedicated: "2025, June, 15",
        area: 26163,
        imageUrl: "images/antofagasta_chile_temple.webp"
    }
];

function createTempleCard(filteredTemples) {
    const container = document.querySelector(".temple-container");

    container.innerHTML = "";

    filteredTemples.forEach(temple => {
        const card = document.createElement("section");
        const name = document.createElement("h2");
        const location = document.createElement("p");
        const dedicated = document.createElement("p");
        const area = document.createElement("p");
        const img = document.createElement("img");

        name.textContent = temple.templeName;

        location.innerHTML = `<span class="label">Location:</span> ${temple.location}`;

        dedicated.innerHTML = `<span class="label">Dedicated:</span> ${temple.dedicated}`;

        area.innerHTML = `<span class="label">Size:</span> ${temple.area.toLocaleString("en-US")} sq ft`;

        img.setAttribute("src", temple.imageUrl);
        img.setAttribute("alt", `${temple.templeName} Temple`);
        img.setAttribute("loading", "lazy");
        img.setAttribute("width", "400");
        img.setAttribute("height", "250");

        card.appendChild(name);
        card.appendChild(location);
        card.appendChild(dedicated);
        card.appendChild(area);
        card.appendChild(img);

        container.appendChild(card);
    });
}

createTempleCard(temples);

const heading = document.querySelector("main h1");

document.querySelector("#home").addEventListener("click", (event) => {
    event.preventDefault();
    heading.textContent = "Home";
    createTempleCard(temples);
});

document.querySelector("#old").addEventListener("click", (event) => {
    event.preventDefault();
    heading.textContent = "Old Temples";

    createTempleCard(temples.filter(temple =>
        parseInt(temple.dedicated) < 1900));
});

document.querySelector("#new").addEventListener("click", (event) => {
    event.preventDefault();
    heading.textContent = "New Temples";

    createTempleCard(temples.filter(temple =>
        parseInt(temple.dedicated) > 2000));
});

document.querySelector("#large").addEventListener("click", (event) => {
    event.preventDefault();
    heading.textContent = "Large Temples";

    createTempleCard(temples.filter(temple =>
        temple.area > 90000));
});

document.querySelector("#small").addEventListener("click", (event) => {
    event.preventDefault();
    heading.textContent = "Small Temples";

    createTempleCard(temples.filter(temple =>
        temple.area < 10000));
});
