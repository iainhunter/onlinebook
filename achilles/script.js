let selectedImages = [];

function selectImage(src) {
    if (selectedImages.length >= 2) {
        // Clear the current selection if two images are already selected
        clearSelection();
    }

    selectedImages.push(src);
    displaySelectedImages();
    addBorderToSelectedThumbnail(src);
}

function displaySelectedImages() {
    const container = document.getElementById('selected-images');
    container.innerHTML = '';
    selectedImages.forEach(src => {
        const img = document.createElement('img');
        img.src = src;
        container.appendChild(img);
    });
}

function clearSelection() {
    selectedImages = [];
    displaySelectedImages();
    removeBordersFromThumbnails();
}

function addBorderToSelectedThumbnail(src) {
    document.querySelector(`[data-src='${src}']`).classList.add('selected');
}

function removeBordersFromThumbnails() {
    document.querySelectorAll('.thumbnail').forEach(thumb => thumb.classList.remove('selected'));
}
