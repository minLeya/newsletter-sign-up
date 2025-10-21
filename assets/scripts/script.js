const form = document.getElementById("form");
const emailInput = document.getElementById("email");
const emailError = document.getElementById("email-error");
const successMessage = document.querySelector(".success-message");
const cardText = document.querySelector(".card-text");
const mobileImage = document.querySelector(".image-mobile");
const desktopImage = document.querySelector(".image-desktop");
const userEmailSpan = document.getElementById("user-email");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const emailValue = emailInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(emailValue)) {
        emailInput.classList.add("error");
        emailError.textContent = "Valid email required";
    } else {
        emailInput.classList.remove("error");
        emailError.textContent = "";

        // Вставляем email пользователя в сообщение
        userEmailSpan.textContent = emailValue;

        // Скрываем форму и картинки
        cardText.style.display = "none";
        mobileImage.style.display = "none";
        desktopImage.style.display = "none";

        // Показываем сообщение об успехе
        successMessage.style.display = "flex";
    }
});
