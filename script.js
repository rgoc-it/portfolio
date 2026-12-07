const arrowContainer = document.getElementById("projectsLinkWrap");

arrowContainer.addEventListener("mouseenter", function() {
    arrowContainer.classList.add("isHovered");
});

arrowContainer.addEventListener("mouseleave", function() {
    arrowContainer.classList.remove("isHovered");
});

const filterButtons = document.querySelectorAll(".filterButton");
const projectCards = document.querySelectorAll("#projectGrid > div");

filterButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        const selectedCategory = button.dataset.category;

        projectCards.forEach(function(card) {
            if (selectedCategory === "all" || card.dataset.category === selectedCategory) {
                card.style.display = "";
            } else {
                card.style.display = "none";
            }
        });

        document.querySelector(".filterButton.active").classList.remove("active");
        button.classList.add("active");
    });
});

const cardPopup = document.getElementById("popup");
const popupImage = document.getElementById("popupImage");
const closePopup = document.getElementById("popupClose");
const popupCategory = document.getElementById("popupCategory");
const popupTitle = document.getElementById("popupTitle");
const popupDescription = document.getElementById("popupDescription");
const popupTags = document.getElementById("popupTags");

projectCards.forEach(function(card) {
    card.addEventListener("click", function() {
        const cardImage = card.querySelector("img");
        const cardCategory = card.querySelector(".projectCategory").textContent;
        const cardTitle = card.querySelector(".projectName").textContent;
        const cardDescription = card.querySelector(".projectDescription").textContent;

        popupImage.src = cardImage.src;
        popupCategory.textContent = cardCategory.split(" - ")[1].trim();
        popupTitle.textContent = cardTitle;
        popupDescription.textContent = cardDescription;
        popupTags.textContent = "";

        card.querySelectorAll(".projectTagPrimary, .projectTagSecondary").forEach(function(tag) {
            const popupTag = document.createElement("span");
            popupTag.textContent = tag.textContent;
            popupTags.appendChild(popupTag);
        });

        cardPopup.style.display = "flex";
    });
});

function hideCardPopup() {
    cardPopup.style.display = "none";
    popupImage.removeAttribute("src");
}

closePopup.addEventListener("click", hideCardPopup);

cardPopup.addEventListener("click", function(event) {
    if (event.target === cardPopup) {
        hideCardPopup();
    }
});

