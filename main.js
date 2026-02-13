document.addEventListener('DOMContentLoaded', () => {
    initGallery();
    initModal();
});

function initGallery() {
    document.querySelectorAll('.gallery-item').forEach(item => {
        item.addEventListener('click', (e) => {
            const img = item.querySelector('img');
            if (img) openModal(img.src);
        });
    });
}

function initModal() {
    const modal = document.getElementById('modal');
    const backdrop = modal.querySelector('.modal-backdrop');

    backdrop.addEventListener('click', closeModal);
}

function openModal(src) {
    const modal = document.getElementById('modal');
    const modalImg = document.getElementById('modal-img');
    modalImg.src = src;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    document.getElementById('modal').classList.remove('active');
    document.body.style.overflow = '';
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
});
