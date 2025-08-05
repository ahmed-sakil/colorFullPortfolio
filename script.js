console.log("I'm running");

const toggleButton = document.querySelector('.nav_toggle');
const closeButton = document.querySelector('.nav_close');
const navMenu = document.querySelector('.nav_menu');

if(toggleButton){
    toggleButton.addEventListener('click', ()=>{

        toggleButton.classList.remove('visible');
        closeButton.classList.add('visible');
        navMenu.classList.add('nav_visible');
    })
}
if(closeButton){
    closeButton.addEventListener('click', ()=>{

        closeButton.classList.remove('visible');
        toggleButton.classList.add('visible');
        navMenu.classList.remove('nav_visible');
    })
}