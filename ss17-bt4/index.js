// let yellowTheme = document.getElementById('theme1');
// let greenTheme = document.getElementById('theme2');
// let grayTheme = document.getElementById('theme3');
// let displayThme = document.getElementById('wrapper')
// yellowTheme.addEventListener('onmouseover', function() {
//     displayThme.classList.add('applyTheme1');
// })
// greenTheme.addEventListener('onmouseover', function() {
//     displayThme.classList.add('applyTheme2');
// })
// grayTheme.addEventListener('onmouseover', function() {
//     displayThme.classList.add('applyTheme3');
// })


let items = document.querySelectorAll('.item');
console.log(items);
let wrappers = document.getElementById('wrapper')

for (let index in items) {
    console.log(items[index]);
    index.onmouseenter = function() {
        let color = index.getAttribute('id');
        wrappers.style.backgroundColor = color;
    }
}