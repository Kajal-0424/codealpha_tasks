function filterImages(category) {

    const images = document.querySelectorAll('.image');

    images.forEach(image => {

        if(category === 'all') {
            image.style.display = 'block';
        }
        else if(image.classList.contains(category)) {
            image.style.display = 'block';
        }
        else {
            image.style.display = 'none';
        }

    });
}

function openLightbox(src) {

    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightbox-img");

    lightbox.style.display = "flex";
    lightboxImg.src = src;
}

function closeLightbox() {

    document.getElementById("lightbox").style.display = "none";
}

document.getElementById("lightbox").addEventListener("click", function(e){

    if(e.target.id === "lightbox"){
        closeLightbox();
    }

});