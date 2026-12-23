const galleryImages =
document.querySelectorAll(".gallery-image");

const imageModal =
document.getElementById("imageModal");

const modalImage =
document.getElementById("modalImage");

const closeModal =
document.getElementById("closeModal");

galleryImages.forEach((image) => {

    image.addEventListener("click", () => {

        imageModal.style.display = "flex";

        modalImage.src = image.src;

    });

});

closeModal.addEventListener("click", () => {

    imageModal.style.display = "none";

});

imageModal.addEventListener("click", (e) => {

    if(e.target === imageModal){

        imageModal.style.display = "none";

    }

});
/* =========================
   PRODUCT FILTER
========================= */

const filterButtons =
document.querySelectorAll(".filter-btn");

const galleryCards =
document.querySelectorAll(".gallery-card");

filterButtons.forEach((button) => {

    button.addEventListener("click", () => {

        /* ACTIVE BUTTON */

        filterButtons.forEach((btn) => {

            btn.classList.remove("active");

        });

        button.classList.add("active");

        const filter =
        button.getAttribute("data-filter");

        galleryCards.forEach((card) => {

            if(filter === "all"){

                card.style.display = "block";

            }

            else if(card.classList.contains(filter)){

                card.style.display = "block";

            }

            else{

                card.style.display = "none";

            }

        });

    });

});
/* PRODUCT SEARCH */

const searchInput =
document.getElementById(
    "searchInput"
);

const cards =
document.querySelectorAll(
    ".gallery-card"
);

searchInput.addEventListener(
    "input",
    () => {

        const searchValue =
        searchInput.value
        .toLowerCase();

        cards.forEach((card) => {

            const productName =
            card.dataset.name
            .toLowerCase();

            if(productName.includes(searchValue)){

                card.classList.remove(
                    "hide-product"
                );

            }

            else{

                card.classList.add(
                    "hide-product"
                );

            }

        });

    }
);
/* =========================
   IMAGE POPUP
========================= */

function openPopup(image){

    const popup =
    document.getElementById(
        "imagePopup"
    );

    const popupImage =
    document.getElementById(
        "popupImage"
    );

    popup.style.display =
    "flex";

    popupImage.src = image.src;

}

function closePopup(){

    document.getElementById(
        "imagePopup"
    ).style.display = "none";

}