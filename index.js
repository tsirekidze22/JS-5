// const box = document.querySelector(".box");

// const newHeading = document.createElement("h2");
// newHeading.textContent = "Hello JS!";
// // box.append(newHeading);
// // box.prepend(newHeading);
// // box.after(newHeading);
// // box.before(newHeading);

// const emailField = document.getElementById("email-field");

// emailField.addEventListener("input", (event) => {
//   const email = event.target.value;
//   if (email.includes("@")) {
//     console.log("Valid Email!");
//   } else {
//     console.log("Please Enter Valid Email!");
//   }
// });

// emailField.addEventListener("change", (event) => {
//   const val = event.target.value;
//   console.log(val);
// });

// const checkbox = document.getElementById("checkbox");
// const checkboxLabel = document.querySelector(".checkbox-label");

// checkbox.addEventListener("change", (event) => {
//   const isChecked = event.target.checked;
//   if (isChecked) {
//     checkboxLabel.classList.add("active");
//   } else {
//     checkboxLabel.classList.remove("active");
//   }
// });

// const registerForm = document.getElementById("register-form");

// registerForm.addEventListener("submit", (e) => {
//   e.preventDefault();
//   console.log("Form Submitted!");
// });

const burgerMenu = document.querySelector(".burger-menu");
const mobileNav = document.querySelector(".mobile-nav");

burgerMenu.addEventListener("click", () => {
  mobileNav.classList.toggle("mobile-nav-visible");

  if (mobileNav.classList.contains("mobile-nav-visible")) {
    burgerMenu.textContent = "✕";
  } else {
    burgerMenu.textContent = "|||";
  }
});
