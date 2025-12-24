/* =======================
   CONTACT FORM
======================= */
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const name = this.name.value;
    const email = this.email.value;
    const message = this.message.value;

    if (name && email && message) {
        document.getElementById('formMessage').textContent =
            "Thank you! Your message has been sent.";
        this.reset();
    } else {
        document.getElementById('formMessage').textContent =
            "Please fill out all fields.";
    }
});


/* =======================
   STATS COUNT ON HOVER
======================= */
document.querySelectorAll('.stat-item').forEach(item => {
    let started = false;

    item.addEventListener('mouseenter', () => {
        if (started) return;
        started = true;

        const countEl = item.querySelector('.count');
        const target = +item.dataset.target;
        let count = 0;

        const update = () => {
            if (count < target) {
                count += target / 100;
                countEl.textContent = Math.ceil(count);
                setTimeout(update, 20);
            } else {
                countEl.textContent = target;
            }
        };
        update();
    });
});


/* =======================
   FEATURED CONTENT CAROUSEL
======================= */
const carouselTrack = document.querySelector('.carousel-track');
const prevBtn = document.querySelector('.carousel-btn.prev');
const nextBtn = document.querySelector('.carousel-btn.next');
const cards = Array.from(carouselTrack.children);

let index = 0;
const cardGap = 20; // gap between cards in px
let cardWidth = cards[0].getBoundingClientRect().width + cardGap;
const maxIndex = cards.length - Math.floor(carouselTrack.parentElement.offsetWidth / cardWidth);

/* Arrange cards */
function setCardPositions() {
    cardWidth = cards[0].getBoundingClientRect().width + cardGap;
    cards.forEach((card, i) => {
        card.style.left = `${i * cardWidth}px`;
    });
}
setCardPositions();
window.addEventListener('resize', () => {
    setCardPositions();
    moveToSlide(index);
});

/* Move to slide */
function moveToSlide(i) {
    index = i;
    // Clamp index so we never show empty space
    const maxShift = cards.length - Math.floor(carouselTrack.parentElement.offsetWidth / cardWidth);
    if (index > maxShift) index = maxShift;
    if (index < 0) index = 0;
    const amount = cards[index].style.left;
    carouselTrack.style.transform = `translateX(-${amount})`;
}

/* Button clicks */
nextBtn.addEventListener('click', () => {
    moveToSlide(index + 1);
});
prevBtn.addEventListener('click', () => {
    moveToSlide(index - 1);
});

/* Optional: swipe support */
let startX = 0;
carouselTrack.addEventListener('touchstart', e => {
    startX = e.touches[0].clientX;
});
carouselTrack.addEventListener('touchend', e => {
    const endX = e.changedTouches[0].clientX;
    if (startX - endX > 50) nextBtn.click();
    if (endX - startX > 50) prevBtn.click();
});
