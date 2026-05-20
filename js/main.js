let likes1 = 0;
let likes2 = 0;
let likes3 = 0;

const contador1 = document.querySelector("#likes-1");
const contador2 = document.querySelector("#likes-2");
const contador3 = document.querySelector("#likes-3");

function darLike1() {
  likes1++;
  contador1.innerHTML = `${likes1} like(s)`;
}

function darLike2() {
  likes2++;
  contador2.innerHTML = `${likes2} like(s)`;
}

function darLike3() {
  likes3++;
  contador3.innerHTML = `${likes3} like(s)`;
}
