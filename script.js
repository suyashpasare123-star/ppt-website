let current = 0;
const slides = document.querySelectorAll(".slide");
const menu = document.getElementById("menu");
const progress = document.getElementById("progress");

slides.forEach((_, i) => {
    let li = document.createElement("li");
    li.innerText = "Slide " + (i + 1);
    li.onclick = () => showSlide(i);
    menu.appendChild(li);
});

function showSlide(index) {
    slides[current].classList.remove("active");
    current = index;
    slides[current].classList.add("active");
    updateProgress();
}

function nextSlide() {
    slides[current].classList.remove("active");
    current = (current + 1) % slides.length;
    slides[current].classList.add("active");
    updateProgress();
}

function prevSlide() {
    slides[current].classList.remove("active");
    current = (current - 1 + slides.length) % slides.length;
    slides[current].classList.add("active");
    updateProgress();
}

document.addEventListener("keydown", e => {
    if (e.key === "ArrowRight") nextSlide();
    if (e.key === "ArrowLeft") prevSlide();
});

setInterval(nextSlide, 5000);

function updateProgress() {
    let percent = ((current + 1) / slides.length) * 100;
    progress.style.width = percent + "%";
}

updateProgress();