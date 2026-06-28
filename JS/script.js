// 1. DOM Elements Selection
const filterButtons = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');
const closeBtn = document.querySelector('.close-btn');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');

let visibleItems = [...galleryItems];
let currentIndex = 0;

// 2. Filter Functionality (Bonus Feature)
filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        document.querySelector('.filter-btn.active').classList.remove('active');
        button.classList.add('active');

        const targetCategory = button.getAttribute('data-target');

        galleryItems.forEach(item => {
            const itemCategory = item.getAttribute('data-category');
            if (targetCategory === 'all' || itemCategory === targetCategory) {
                item.classList.remove('hide');
            } else {
                item.classList.add('hide');
            }
        });

        visibleItems = [...galleryItems].filter(item => !item.classList.contains('hide'));
    });
});

// 3. Lightbox Modal & Navigation

function openLightbox(index) {
    currentIndex = index;
    const currentItem = visibleItems[currentIndex];
    const imgSource = currentItem.querySelector('img').src;
    const imgAlt = currentItem.querySelector('img').alt;

    lightboxImg.src = imgSource;
    lightboxCaption.textContent = imgAlt;
    lightbox.classList.add('active');
}

galleryItems.forEach(item => {
    item.addEventListener('click', () => {
        const indexInVisible = visibleItems.indexOf(item);
        if (indexInVisible !== -1) {
            openLightbox(indexInVisible);
        }
    });
});

function showNextImage() {
    if (visibleItems.length <= 1) return;
    currentIndex = (currentIndex + 1) % visibleItems.length; 
    openLightbox(currentIndex);
}

function showPrevImage() {
    if (visibleItems.length <= 1) return;
    currentIndex = (currentIndex - 1 + visibleItems.length) % visibleItems.length; 
    openLightbox(currentIndex);
}

function closeLightbox() {
    lightbox.classList.remove('active');
}

nextBtn.addEventListener('click', showNextImage);
prevBtn.addEventListener('click', showPrevImage);
closeBtn.addEventListener('click', closeLightbox);

lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        closeLightbox();
    }
});

// 4. Keyboard Support (Bonus Enhancement)
document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') showNextImage();
    if (e.key === 'ArrowLeft') showPrevImage();
});