// 1

const plus = document.querySelector("#plus");
const minus = document.querySelector("#minus");
const count = document.querySelector("#count");

let counter = 0;

plus.addEventListener("click", () => {
    counter++;

    count.innerText = counter;
    count.style.color = "green";
});


minus.addEventListener("click", () => {

    if (counter > 0) {
        counter--;

        count.innerText = counter;
        count.style.color = "red";
    }

});

// 2

const box = document.querySelector("#box");
const x = document.querySelector("#x");
const y = document.querySelector("#y");

box.addEventListener("mousemove", (event) => {
    x.innerText = event.offsetX;
    y.innerText = event.offsetY;
});

// 3

const color = document.querySelector("#color");

color.addEventListener("input", () => {
    document.body.style.background = color.value;
});