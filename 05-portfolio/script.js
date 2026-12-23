const helloButton = document.getElementById("helloButton");
const helloMessage = document.getElementById("helloMessage");

helloButton.addEventListener("click", () => {
  helloMessage.textContent = "Thanks for visiting my portfolio. Have a lovely day! ✨";
});

document.getElementById("year").textContent = new Date().getFullYear();
