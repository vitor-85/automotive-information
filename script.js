let prevButton = document.getElementById('prev');
let nextButton = document.getElementById('next');
let container = document.querySelector('.container');
let items = container.querySelectorAll('.list .item');
let ondic = document.querySelector('.ondic');
let dots = ondic.querySelectorAll('ul li');
let list = container.querySelector('.list');

let active=0
let firistposition = 0
let lastposition = items.length - 1

function setSlider(){

let itemOld = container .querySelector('.list .item.active');
    itemOld.classList.remove('active');

let dotOld = ondic.querySelector('ul li.active');  
    dotOld.classList.remove('active');  
    dots[active].classList.add('active');

    ondic.querySelector('.number').innerHTML = '0' + (active + 1)

}

nextButton.onclick = () => {
   
    active = active + 1 > lastposition ? 0 : active + 1
    setSlider()
    items[active].classList.add('active')
}

prevButton.onclick = () => {
    
    active = active - 1 < firistposition ? lastposition : active - 1
    setSlider()
    items[active].classList.add('active')
}
