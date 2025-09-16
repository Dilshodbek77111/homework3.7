// let nameInput = document.querySelector("#nameInput");
// let tagInput = document.querySelector("#tagInput");
// let btn = document.querySelector("#btn");
// let result = document.querySelector("#result");

// btn.addEventListener("click", function () {
//   let nameValue = nameInput.value.trim();
//   let tagValue = tagInput.value.trim().toLowerCase();

//   if (nameValue && tagValue) {
    
//     let el = document.createElement(tagValue);
//     el.textContent = nameValue;

//     result.appendChild(el);
//   } else {
//     alert("Iltimos, ikkala inputni ham toldiring!");
//   }
// });

// _______________________________________________________________________________

let input = document.querySelector("#numberInput");
let btn = document.querySelector("#runBtn");
let result = document.querySelector("#result");

btn.addEventListener("click", function () {
  let n = parseInt(input.value); // foydalanuvchi kiritgan son
  result.innerHTML = ""; // eski natijani tozalash

  if (isNaN(n) || n <= 0) {
    alert("Iltimos, musbat son kiriting!");
    return;
  }

  for (let i = 1; i <= n; i++) {
    let li = document.createElement("li");

    if (i % 3 === 0 && i % 5 === 0) {
      li.textContent = "FizzBuzz";
    } else if (i % 3 === 0) {
      li.textContent = "Fizz";
    } else if (i % 5 === 0) {
      li.textContent = "Buzz";
    } else {
      li.textContent = i;
    }

    result.appendChild(li);
  }
});
