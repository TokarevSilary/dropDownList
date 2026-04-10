const dropDownValue = document.querySelector(".dropdown__value");
const listDrop = document.querySelector(".dropdown__list");
const valueDropDown = document.querySelectorAll(".dropdown__link");

dropDownValue.addEventListener("click", function () {
    listDrop.classList.toggle("dropdown__list_active");
})

valueDropDown.forEach((item) => {
    item.addEventListener("click", function (event) {
        event.preventDefault();
        dropDownValue.textContent = item.textContent;
        listDrop.classList.remove("dropdown__list_active");
    })
})




