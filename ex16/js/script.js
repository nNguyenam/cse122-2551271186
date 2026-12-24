'use strict';

const formEl = document.getElementById('form-viec');
const inputEl = document.getElementById('nhap-viec');
const loiEl = document.getElementById('loi-nhap');
const danhSachEl = document.getElementById('danh-sach');
const thongKeEl = document.getElementById('thong-ke');

const danhSachViec = [
  { id: 1, ten: 'Ôn tập HTML5 ngữ nghĩa và CSS Grid', done: true },
  { id: 2, ten: 'Hoàn thành bài tập JavaScript Chương 2', done: false },
  { id: 3, ten: 'Quay video giải thích bài tập bằng OBS', done: false }
];

let nextId = 4;

function taoMucViec(viec) {
  const li = document.createElement('li');
  if (viec.done) li.classList.add('done');

  const btnToggle = document.createElement('button');
  btnToggle.type = 'button';
  btnToggle.className = 'muc-viec';
  btnToggle.setAttribute('aria-pressed', String(viec.done));

  const oKiem = document.createElement('span');
  oKiem.className = 'o-kiem';
  oKiem.textContent = viec.done ? '✓' : '';

  const tenViec = document.createElement('span');
  tenViec.className = 'ten-viec';
  tenViec.textContent = viec.ten;

  btnToggle.append(oKiem, tenViec);
  btnToggle.addEventListener('click', () => {
    viec.done = !viec.done;
    hienThi();
  });

  const btnXoa = document.createElement('button');
  btnXoa.type = 'button';
  btnXoa.className = 'nut-xoa';
  btnXoa.textContent = 'Xoá';
  btnXoa.addEventListener('click', () => {
    const idx = danhSachViec.findIndex((item) => item.id === viec.id);
    if (idx !== -1) {
      danhSachViec.splice(idx, 1);
      hienThi();
    }
  });

  li.append(btnToggle, btnXoa);
  return li;
}

function hienThi() {
  danhSachEl.replaceChildren(...danhSachViec.map(taoMucViec));
  const chuaXong = danhSachViec.filter((v) => !v.done).length;
  thongKeEl.textContent = `Còn ${chuaXong} việc chưa hoàn thành`;
}

formEl.addEventListener('submit', (e) => {
  e.preventDefault();
  const ten = inputEl.value.trim();
  if (!ten) {
    loiEl.textContent = 'Vui lòng nhập tên công việc trước khi thêm.';
    inputEl.focus();
    return;
  }
  loiEl.textContent = '';
  danhSachViec.push({ id: nextId++, ten, done: false });
  inputEl.value = '';
  inputEl.focus();
  hienThi();
});

hienThi();
