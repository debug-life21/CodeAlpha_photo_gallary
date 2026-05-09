const fullImageBox = document.getElementById('fullImageBox');
const fullImage = document.getElementById('fullImage');
const imageCaption = document.getElementById('imageCaption');
const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));
let currentIndex = 0;

function openFullImage(image) {
    const galleryItem = image.parentElement;
    currentIndex = galleryItems.indexOf(galleryItem);
    fullImage.src = image.src;
    imageCaption.textContent = galleryItem.dataset.caption || '';
    fullImageBox.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function closeFullImage() {
    fullImageBox.style.display = 'none';
    document.body.style.overflow = 'auto';
}

function navigateImage(direction) {
    currentIndex = (currentIndex + direction + galleryItems.length) % galleryItems.length;
    const currentItem = galleryItems[currentIndex];
    const img = currentItem.querySelector('img');
    fullImage.src = img.src;
    imageCaption.textContent = currentItem.dataset.caption || '';
}

document.addEventListener('keydown', (event) => {
    if (fullImageBox.style.display === 'flex') {
        if (event.key === 'Escape') closeFullImage();
        if (event.key === 'ArrowLeft') navigateImage(-1);
        if (event.key === 'ArrowRight') navigateImage(1);
    }
});

fullImageBox.addEventListener('click', (event) => {
    if (event.target === fullImageBox) closeFullImage();
});