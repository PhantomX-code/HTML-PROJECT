const menuBtn = document.getElementById("menuBtn");
const navList = document.getElementById("navList");

if (menuBtn && navList) {
  menuBtn.addEventListener("click", () => {
    navList.classList.toggle("show");
  });
}

const filterBtns = document.querySelectorAll(".filter-btn");
const items = document.querySelectorAll(".item");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const type = btn.dataset.type;
    items.forEach((item) => {
      if (type === "all" || item.dataset.type === type) {
        item.classList.remove("hidden");
      } else {
        item.classList.add("hidden");
      }
    });
  });
});

const msgForm = document.getElementById("msgForm");
const statusMsg = document.getElementById("statusMsg");

if (msgForm && statusMsg) {
  msgForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("senderName").value.trim();
    statusMsg.textContent = "Thanks " + name + ", your note is ready to send.";
    msgForm.reset();
  });
}