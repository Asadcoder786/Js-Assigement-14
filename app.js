
// problem 1
// part 1
let mainContent = document.getElementById("main-content")
// part 2
console.log("All elements of Main-Content:",mainContent.children);
// part 3
let render = document.getElementsByClassName("render")
for(let i = 0;i< render.length ; i++){
    console.log(render[i].innerHTML);
    
}
// part 4
let firstName = document.getElementById("first-name")
firstName.value = "Alex"
// part 5
let lastName = document.getElementById("last-name")
lastName.value = "Bank"
// part 6
let emailInput = document.getElementById("email")
emailInput.value = "alexbank@example.com"
// problem 2
// part 1
let formContent = document.getElementById("form-content")
console.log("Node type of form Content:",formContent.nodeType);
// part 2
// let lastName = document.getElementById("last-name")
console.log("Node type of lastName:",lastName.nodeType);
console.log("Node type of lastName:",lastName.childNodes);
// part 3
lastName.textContent = "Last Name: Alex Bhai";
// console.log(lastName.textContent);
// part 4
console.log("First child of Main Content:",mainContent.firstChild);
console.log("last child of Main Content:",mainContent.lastChild);
// part 5
console.log("Next sibling of last Name : " ,lastName.nextSibling);
console.log("Previous sibling of last Name : " ,lastName.previousSibling);
// part 6
console.log("Parent Node of email:",emailInput.parentNode);
console.log("Node type of email:",emailInput.nodeType);









