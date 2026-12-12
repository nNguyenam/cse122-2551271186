const nutGat = document.getElementById("nut-gat");
const trangThai = document.getElementById("trang-thai");

nutGat.addEventListener("click", () => {
  const dangToi = document.body.classList.toggle("toi");
  nutGat.setAttribute("aria-pressed", String(dangToi));

  if (dangToi) {
    trangThai.textContent = "Đây là giao diện ở chế độ TỐI (đang bật).";
  } else {
    trangThai.textContent = "Đây là giao diện ở chế độ SÁNG (đang tắt chế độ tối).";
  }
});