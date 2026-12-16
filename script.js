
// 1. Variables

const firstName = "Thanush";

let age = 25;

const isStudent = true;

const hobbies = ["Coding", "Football", "Music"];

const person = {
    firstName: firstName,
    age: age,
    city: "Colombes"
};


// 2. Display variable types

console.log(typeof firstName);
console.log(typeof age);
console.log(typeof isStudent);
console.log(typeof hobbies);
console.log(typeof person);


// 3. Create description function

function createDescription(age, city) {
    return "I am " + age + " years old and I live in " + city + ".";
}


// 4. Select HTML elements

const nameElement = document.querySelector("#name");

const descriptionElement = document.querySelector("#description");

const hobbiesElement = document.querySelector("#hobbies");

const statusElement = document.querySelector("#status");

const card = document.querySelector(".card");

const themeButton = document.querySelector("#theme-button");

const ageButton = document.querySelector("#age-button");


// 5. Fill the presentation card

nameElement.textContent = firstName;

descriptionElement.textContent = createDescription(age, person.city);


// 6. Student or Employed condition

if (isStudent) {
    statusElement.textContent = "Status: Student";
} else {
    statusElement.textContent = "Status: Employed";
}


// 7. Create hobbies list

hobbies.forEach(function(hobby) {

    const li = document.createElement("li");

    li.textContent = hobby;

    hobbiesElement.appendChild(li);

});


// 8. Change theme

themeButton.addEventListener("click", function() {

    card.classList.toggle("card--dark");

    if (card.classList.contains("card--dark")) {
        themeButton.textContent = "Light Theme";
    } else {
        themeButton.textContent = "Dark Theme";
    }

});


// 9. Increase age

ageButton.addEventListener("click", function() {

    age = age + 1;

    descriptionElement.textContent = createDescription(age, person.city);

});
