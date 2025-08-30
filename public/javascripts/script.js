
setTimeout(() => {
    const flash = document.querySelector('.animate__slideInDown');
    if (flash){
        // Replace the entry animation with exit animation
        flash.classList.remove('animate__slideInDown');
        flash.classList.add('animate__slideOutUp');

        flash.addEventListener('animationend', () => flash.remove());
    }
}, 4000);

