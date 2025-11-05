const container = document.querySelector('.container');
const magnifier = document.querySelector('.magnifier');
magnifier.addEventListener('click',()=>{
    container.classList.toggle('active');
})