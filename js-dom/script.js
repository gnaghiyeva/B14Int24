// function myFunction(name){
//         console.log("Salam"+" "+name);
//        }

// myFunction("Talib")

function showMessage() {
  alert("Bye");
}

function changeInfo() {
  console.log("melumat deyisdi");
}

// let x = document.getElementById('title')
// x.textContent=('Yeni mezmun')

// x.style.color = "red"
// x.style.fontSize = "50px"

let dropList = document.querySelector(".dropdown_list");
// let myDropMenu = document.querySelector(".dropMenu");
// console.log(myDropMenu);
console.log(dropList);



// function toogleMenu() {
//   if (myDropMenu.style.display === 'none') {
//     dropList.style.display = 'block';
//   } else {
//     dropList.style.display = 'none';
//   }
// }

function toogleMenu() {
  if (dropList.style.display === 'none') {
    dropList.style.display = 'block';
  } else {
    dropList.style.display = 'none';
  }
}

//add event listener
let button = document.getElementById("btn");

button.addEventListener("click", function() {
    alert("Düyməyə klik edildi");
});
