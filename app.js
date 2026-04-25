let count = 0;
function increament() {
    count++;
    document.getElementById('counter').innerHTML = count;
}
function decreament() {
    if (count > 0) {
        count--;
        document.getElementById('counter').innerHTML = count;
    }
}
function reset() {
    count = 0;
    document.getElementById('counter').innerHTML = count;
}