const textBox = document.getElementById("textBox");
const wrapper = document.querySelector(".text-wrapper");

let position = 0;
let speed = 0.3; // kecil = lambat

const wrapperHeight = wrapper.clientHeight;
const textHeight = textBox.scrollHeight;

function scrollText() {
  position += speed;
  textBox.style.transform = `translateY(-${position}px)`;

  // STOP di akhir (semua teks kebaca)
  if (position + wrapperHeight >= textHeight) {
    return;
  }

  requestAnimationFrame(scrollText);
}

// delay sebelum jalan
setTimeout(scrollText, 1500);