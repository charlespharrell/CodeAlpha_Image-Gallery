let currentIndex = 0;

const gallery = document.querySelector('.gallery')
const lightbox = document.querySelector('.lightbox');
const lightboxImg = document.querySelector('.lightbox-img');
const closeBtn = document.querySelector('.close');
const nextBtn = document.querySelector('.next');
const prevBtn = document.querySelector('.prev');

images.forEach((image, index) => {

    const img = document.createElement('img')
    img.src  = image;


    img.addEventListener('click', () =>{
        currentIndex = index
        lightbox.style.display = 'flex'
        lightboxImg.src = images[currentIndex]
    })
    gallery.appendChild(img)

})

closeBtn.addEventListener('click', () =>{
    lightbox.style.display = 'none'
})

nextBtn.addEventListener('click', () =>{
    currentIndex++;

    if(currentIndex >= images.length){
        currentIndex = 0;
    }
    lightboxImg.src = images[currentIndex]

})

prevBtn.addEventListener('click', ()=>{
    currentIndex--;

    if(currentIndex < 0){
        currentIndex = images.length -1
    }

    lightboxImg.src = images[currentIndex]
})

lightbox.addEventListener('click', (e)=>{
    if(e.target === lightbox){
        lightbox.style.display = 'none'
    }
})
