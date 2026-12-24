'use strict';

const formEl = document.getElementById('form-dk');
const hoTenEl = document.getElementById('ho-ten');
const emailEl = document.getElementById('email');
const matKhauEl = document.getElementById('mat-khau');
const xacNhanEl = document.getElementById('xac-nhan');
const ketQuaGuiEl = document.getElementById('ket-qua-gui');

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function datTrangThai(inputEl, tbId, hopLe, thongBao) {
  const tbEl = document.getElementById(tbId);
  inputEl.classList.remove('loi', 'ok');
  tbEl.classList.remove('loi', 'ok');

  if (hopLe) {
    inputEl.classList.add('ok');
    tbEl.classList.add('ok');
    tbEl.textContent = '✓ Hợp lệ';
    inputEl.setAttribute('aria-invalid', 'false');
  } else {
    inputEl.classList.add('loi');
    tbEl.classList.add('loi');
    tbEl.textContent = `✗ ${thongBao}`;
    inputEl.setAttribute('aria-invalid', 'true');
  }
  return hopLe;
}

function kiemTraHoTen() {
  const val = hoTenEl.value.trim();
  if (!val) return datTrangThai(hoTenEl, 'tb-ho-ten', false, 'Họ và tên không được để trống.');
  if (val.length < 2) return datTrangThai(hoTenEl, 'tb-ho-ten', false, 'Họ và tên phải có tối thiểu 2 ký tự.');
  return datTrangThai(hoTenEl, 'tb-ho-ten', true);
}

function kiemTraEmail() {
  const val = emailEl.value.trim();
  if (!val) return datTrangThai(emailEl, 'tb-email', false, 'Email không được để trống.');
  if (!EMAIL_REGEX.test(val)) return datTrangThai(emailEl, 'tb-email', false, 'Email không đúng định dạng (ví dụ: an.nv@tlu.edu.vn).');
  return datTrangThai(emailEl, 'tb-email', true);
}

function kiemTraMatKhau() {
  const val = matKhauEl.value;
  if (val.length < 6) return datTrangThai(matKhauEl, 'tb-mat-khau', false, 'Mật khẩu phải có ít nhất 6 ký tự.');
  return datTrangThai(matKhauEl, 'tb-mat-khau', true);
}

function kiemTraXacNhan() {
  const val = xacNhanEl.value;
  if (!val) return datTrangThai(xacNhanEl, 'tb-xac-nhan', false, 'Vui lòng nhập lại mật khẩu.');
  if (val !== matKhauEl.value) return datTrangThai(xacNhanEl, 'tb-xac-nhan', false, 'Mật khẩu xác nhận không khớp.');
  return datTrangThai(xacNhanEl, 'tb-xac-nhan', true);
}

hoTenEl.addEventListener('input', kiemTraHoTen);
emailEl.addEventListener('input', kiemTraEmail);
matKhauEl.addEventListener('input', () => {
  kiemTraMatKhau();
  if (xacNhanEl.value) kiemTraXacNhan();
});
xacNhanEl.addEventListener('input', kiemTraXacNhan);

formEl.addEventListener('submit', (e) => {
  e.preventDefault();
  const ok1 = kiemTraHoTen();
  const ok2 = kiemTraEmail();
  const ok3 = kiemTraMatKhau();
  const ok4 = kiemTraXacNhan();

  if (ok1 && ok2 && ok3 && ok4) {
    ketQuaGuiEl.textContent = 'Đăng ký tài khoản thành công!';
  } else {
    ketQuaGuiEl.textContent = '';
  }
});
