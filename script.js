const dishes = [
    {
        name: "Greek Salad",
        description: "Fresh Vegetables, Feta Cheese, Olives and Herbs",
        image: "images/greek-salad.jpg"
    },
    {
        name: "Lemon Pasta",
        description: "Fresh pasta with lemon, herbs and parmesan",
        image: "images/lemon-pasta.jpg"
    },
    {
        name: "Mediterranean Mixed Grill",
        description: "A delicious selection of grilled meats and vegetables",
        image: "images/mediterrenean-mixed-grill.jpg"
    }
];

let currentDish = 0;

function showNextDish() {
    const text = document.querySelector(".specials-text");
    const image = document.getElementById("special-image");

    text.classList.add("slide-out");
    image.classList.add("slide-out");

    setTimeout(() => {
        currentDish = (currentDish + 1) % dishes.length;

        document.getElementById("special-name").textContent =
            dishes[currentDish].name;

        document.getElementById("special-description").textContent =
            dishes[currentDish].description;

        image.src = dishes[currentDish].image;
        image.alt = dishes[currentDish].name;

        text.classList.remove("slide-out");
        image.classList.remove("slide-out");

        text.classList.add("slide-in");
        image.classList.add("slide-in");

        void text.offsetWidth;

        requestAnimationFrame(() => {
            text.classList.remove("slide-in");
            image.classList.remove("slide-in");
        });

    }, 600);
}

setInterval(showNextDish, 4000);