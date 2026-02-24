const clock = document.querySelector('#time');

setInterval(function(){
    const date = new Date();
    clock.innerHTML =date.toLocaleTimeString("hi-IN");
});