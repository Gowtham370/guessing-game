const input = document.querySelector("input");
const lowMsg = document.querySelector(".guess1");
const highMsg = document.querySelector(".guess2");

const target = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

function blink(element) {
  element.classList.add("blink");
  setTimeout(() => {
    element.classList.remove("blink");
  }, 600);
}

function showPopup(message) {
  const popup = document.createElement("div");
  popup.className = "custom-popup";
  popup.innerHTML = `
    <div class="popup-box">
      <h4>${message}</h4>
      <button class="btn btn-success btn-sm mt-2">OK</button>
    </div>
  `;

  document.body.appendChild(popup);

  popup.querySelector("button").addEventListener("click", () => {
    popup.remove();
  });
}
input.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    const guess = Number(input.value);
    attempts++;
    if (guess < target) {
      blink(lowMsg);
    } else if (guess > target) {
      blink(highMsg);
    } else {
      showPopup(` Correct! You guessed it in ${attempts} attempts`);
      input.disabled = true;
    }
    input.value = "";
  }
});

