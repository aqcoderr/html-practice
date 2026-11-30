// localStorage.setItem("fullname", "Qobilov Alisher");
// localStorage.setItem("age", 18);
// const user = localStorage.getItem("fullname");
// const userAge = localStorage.getItem("age");

// console.log(user);
// console.log(userAge);

const input = document.querySelector("#input");
const addBtn = document.querySelector("#addbtn");

addBtn.addEventListener("click", function() {

    const inputValue = input.value;

    localStorage.setItem("text", inputValue);
   
});

 const savedText = localStorage.getItem("text");

    console.log(savedText);
    