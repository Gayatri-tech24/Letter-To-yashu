const mailbox = document.querySelector("#mailbox");
const envelope = document.querySelector("#envelope");
const letterCard = document.querySelector("#letter-card");
const closeLetter = document.querySelector("#close-letter");
const hint = document.querySelector("#hint");

mailbox.addEventListener("click", () => {
  mailbox.hidden = true;
  envelope.hidden = false;
  hint.textContent = "A letter just for you! Tap it to open.";
  envelope.focus();
});

envelope.addEventListener("click", () => {
  letterCard.hidden = false;
  hint.textContent = "Hope your birthday is as wonderful as you are!";
  closeLetter.focus({ preventScroll: true });
});

closeLetter.addEventListener("click", () => {
  letterCard.hidden = true;
  envelope.focus();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !letterCard.hidden) {
    letterCard.hidden = true;
    envelope.focus();
  }
});

document.querySelectorAll(".photo-input").forEach((input) => {
  input.addEventListener("change", () => {
    const file = input.files[0];
    if (!file) return;

    const slot = input.closest(".photo-slot");
    const image = slot.querySelector("img");
    const placeholder = slot.querySelector(".photo-placeholder");

    image.src = URL.createObjectURL(file);
    image.hidden = false;
    placeholder.hidden = true;
  });
});
