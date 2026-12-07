const textInput = document.getElementById("textInput");
const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");
const result = document.getElementById("result");

searchButton.addEventListener("click", function() {

    const text = textInput.value;
    const searchFragment = searchInput.value;

    result.innerHTML = "";

    if (text.trim() === "") {
        result.textContent = "Будь ласка, введіть текст.";
        return;
    }

    if (searchFragment.trim() === "") {
        result.textContent = "Будь ласка, введіть фрагмент для пошуку.";
        return;
    }

    const sentences = text.split(/[.!?]+/);

    const results = sentences.filter(function(sentence) {
        return sentence.toLowerCase().includes(searchFragment.toLowerCase());
    });

    if (results.length === 0) {
        result.textContent = "Речень із заданим фрагментом не знайдено.";
        return;
    }

    results.forEach(function(sentence) {
        const paragraph = document.createElement("p");

        paragraph.textContent = sentence.trim() + ".";

        result.appendChild(paragraph);
    });
});