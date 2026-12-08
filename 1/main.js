document.addEventListener('DOMContentLoaded', () => {
    const openButton = document.querySelector('.js-open-modal');
    if (!openButton) return;

    const modal = document.querySelector(openButton.dataset.target);
    if (!modal) return;

    const closeButton = modal.querySelector('.js-close-modal');

    const openModal = () => {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    };

    const closeModal = () => {
        modal.style.display = 'none';
        document.body.style.overflow = '';
    };

    openButton.addEventListener('click', openModal);

    if (closeButton) {
        closeButton.addEventListener('click', closeModal);
    }

    modal.addEventListener('click', event => {
        if (event.target.closest('.modal-dialog')) return;
        closeModal();
    });

    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && modal.style.display === 'block') {
            closeModal();
        }
    });
});