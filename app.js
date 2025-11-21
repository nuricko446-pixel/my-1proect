const btn = document.querySelectorAll('.but');
const h1 = document.querySelector('.ks1');

let count = 0;

btn[0].onclick = () => {
  count--;
  h1.innerText = count;
  h1 .style.color = "red"
}

btn[1].onclick = () => {
  count++;
  h1.innerText = count;
  h1 .style.color = "blue"
}

btn[2].onclick = () => {
  count = 0;
  h1.innerText = count;
   h1 .style.color = "#f1f1f1"
}