// Wait until page fully loads
document.addEventListener("DOMContentLoaded", function () {

    // Show only home section initially
    showOnly("sectionhome");

    // Form submit handling
    const form = document.getElementById("myForm");
    if (form) {
        form.addEventListener("submit", function (event) {
            event.preventDefault();
            showOnly("sectionworld");
        });
    }
});

// SECTION DISPLAY FUNCTION
function showOnly(sectionId) {

    const allSections = document.querySelectorAll("body > div, body > article");

    allSections.forEach(function (section) {
        section.style.display = "none";
    });

    const active = document.getElementById(sectionId);
    if (active) {
        active.style.display = "block";
    }
}

// Alias for your HTML onclick="display()"
function display(sectionId) {
    showOnly(sectionId);
}


// LIKE SYSTEM
const likeCounts = {};

function likeBook(bookKey) {

    if (!likeCounts[bookKey]) {
        likeCounts[bookKey] = 0;
    }

    likeCounts[bookKey]++;

    // Safe ID selector (remove spaces automatically)
    const safeKey = bookKey.replace(/\s+/g, "");
    const likeElement = document.getElementById("like-" + safeKey);

    if (likeElement) {
        likeElement.textContent = likeCounts[bookKey];
    }
}


// FAVOURITES SYSTEM
const favourites = [];

function addFavourite(bookName) {

    if (!favourites.includes(bookName)) {
        favourites.push(bookName);
        alert(bookName + " added to favourites ⭐");
    } else {
        alert("Already in favourites ⚠");
    }
}

function showFavourites() {

    const favList = document.getElementById("favList");
    favList.innerHTML = "";

    if (favourites.length === 0) {
        favList.innerHTML = "<li>No favourites added yet.</li>";
        return;
    }

    favourites.forEach(function (book) {
        const li = document.createElement("li");
        li.textContent = book;
        favList.appendChild(li);
    });
}


// RANDOM BOOK NAVIGATION
function randomBook() {

    const sections = [
        "section1", "section2", "section3", "section4", "section5",
        "sectionmaha", "sectionkiran", "sectionmeluha",
        "sectionarjun", "sectionnaga",
        "sectionheart", "sectionrico", "sectionsome",
        "sectionwhen", "sectionthing",
        "sectiondracula", "sectionit", "sectionhouse",
        "sectionhead", "sectionhaunt",
        "sectionwinter", "sectionlock",
        "sectionsilent", "sectionhard", "sectionnight"
    ];

    const randomIndex = Math.floor(Math.random() * sections.length);
    showOnly(sections[randomIndex]);
}


// MOTIVATIONAL QUOTES
const quotes = [
    "Small steps every day lead to big success.",
    "Discipline is choosing what you want most over what you want now.",
    "Your only limit is your mindset.",
    "Consistency builds greatness.",
    "Dream big. Start small. Act now."
];

function newQuote() {

    const randomIndex = Math.floor(Math.random() * quotes.length);
    alert(quotes[randomIndex]);
}