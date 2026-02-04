
let heading = document.getElementById("main-heading");
console.log(heading);
heading.textContent = "DOM Element Selected by ID";


let paragraphs = document.getElementsByTagName("p");
console.log(paragraphs);
paragraphs[0].textContent = "First paragraph updated";


let buttons = document.getElementsByClassName("btn");
console.log(buttons);
buttons[1].textContent = "Click Me";


let qsHeading = document.querySelector(".qs-heading");
console.log(qsHeading);
qsHeading.style.color = "blue";

let listItems = document.querySelectorAll("li");
console.log(listItems);
listItems.forEach(item => {
    item.style.color = "green";
});


let styledPara = document.querySelector(".styled-para");
console.log(styledPara);
styledPara.style.fontSize = "20px";
styledPara.style.color = "white";
styledPara.style.backgroundColor = "black";
