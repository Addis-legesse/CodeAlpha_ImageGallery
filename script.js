const images = document.querySelectorAll('.gallery-item'); /* Selects all images with the class 'gallery-item' */
const lightbox = document.getElementById('lightbox'); /* Selects the lightbox container by its ID */
const lightboxImg = document.getElementById('lightbox-img'); /* Selects the image element inside the lightbox */
const filterButtons = document.querySelectorAll('.filter-btn');
let currentIndex = 0; /* Keeps track of which image is currently being viewed */

images.forEach((img, index) => { /* Iterates through each image to attach an event */
    img.addEventListener('click', () => { /* Listens for a click on an image */
        lightbox.style.display = 'block'; /* Makes the lightbox visible */
        lightboxImg.src = img.src; /* Sets the lightbox image to the clicked image's source */
        currentIndex = index; /* Updates the current index to the clicked image's position */
    });
});

document.getElementById('next').addEventListener('click', () => { /* Listens for a click on the next button */
    currentIndex = (currentIndex + 1) % images.length; /* Moves to the next index; loops back to 0 at the end */
    lightboxImg.src = images[currentIndex].src; /* Updates the lightbox image source to the new index */
});

document.getElementById('close').addEventListener('click', () => { /* Listens for a click on the close button */
    lightbox.style.display = 'none'; /* Hides the lightbox when clicked */
});
filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Update active class
        document.querySelector('.filter-btn.active').classList.remove('active');
        button.classList.add('active');

        const category = button.getAttribute('data-filter');
        images.forEach(img => {
            // Show all or match category
            if (category === 'all' || img.getAttribute('data-category') === category) {
                img.style.display = 'block';
            } else {
                img.style.display = 'none';
            }
        });
    });
});