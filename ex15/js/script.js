'use strict';

const phepTinhEl = document.getElementById('phep-tinh');
const ketQuaEl = document.getElementById('ket-qua');
const luoiPhimEl = document.getElementById('luoi-phim');

let bieuThuc = '';
let daTinh = false;

function dinhDangHienThi(str) {
  return str.replace(/\*/g, '×').replace(/\//g, '÷').replace(/-/g, '−');
}

// Bộ phân tích biểu thức đệ quy an toàn (không dùng eval)
function tinhBieuThuc(input) {
  const tokens = input.match(/\d+(?:\.\d+)?|[+\-*/%()]/g);
  if (!tokens || tokens.join('') !== input.replace(/\s+/g, '')) {
    throw new Error('Biểu thức không hợp lệ');
  }
  let pos = 0;

  function parseExpr() {
    let val = parseTerm();
    while (tokens[pos] === '+' || tokens[pos] === '-') {
      const op = tokens[pos++];
      const right = parseTerm();
      val = op === '+' ? val + right : val - right;
    }
    return val;
  }

  function parseTerm() {
    let val = parseFactor();
    while (tokens[pos] === '*' || tokens[pos] === '/' || tokens[pos] === '%') {
      const op = tokens[pos++];
      const right = parseFactor();
      if ((op === '/' || op === '%') && right === 0) {
        throw new Error('Không thể chia cho 0');
      }
      if (op === '*') val *= right;
      else if (op === '/') val /= right;
      else val %= right;
    }
    return val;
  }

  function parseFactor() {
    if (tokens[pos] === '-') {
      pos++;
      return -parseFactor();
    }
    if (tokens[pos] === '+') {
      pos++;
      return parseFactor();
    }
    if (tokens[pos] === '(') {
      pos++;
      const val = parseExpr();
      if (tokens[pos] !== ')') throw new Error('Thiếu dấu ngoặc đóng');
      pos++;
      return val;
    }
    const num = Number(tokens[pos++]);
    if (Number.isNaN(num)) throw new Error('Số không hợp lệ');
    return num;
  }

  const result = parseExpr();
  if (pos !== tokens.length || !Number.isFinite(result)) {
    throw new Error('Lỗi cú pháp');
  }
  return Math.round(result * 1e10) / 1e10;
}

function capNhatManHinh(ketQuaText) {
  phepTinhEl.textContent = bieuThuc ? dinhDangHienThi(bieuThuc) : '0';
  if (ketQuaText !== undefined) {
    ketQuaEl.textContent = ketQuaText;
  }
}

function xoaHet() {
  bieuThuc = '';
  daTinh = false;
  capNhatManHinh('0');
}

function tinhKetQua() {
  if (!bieuThuc) return;
  try {
    const kq = tinhBieuThuc(bieuThuc);
    capNhatManHinh(String(kq));
    bieuThuc = String(kq);
    daTinh = true;
  } catch (err) {
    ketQuaEl.textContent = err.message === 'Không thể chia cho 0' ? 'Lỗi chia 0' : 'Lỗi';
    daTinh = true;
  }
}

function nhapKyTu(val) {
  const laToanTu = ['+', '-', '*', '/', '%'].includes(val);
  if (daTinh) {
    bieuThuc = laToanTu ? bieuThuc : '';
    daTinh = false;
  }
  bieuThuc += val;
  capNhatManHinh();
}

luoiPhimEl.addEventListener('click', (e) => {
  const btn = e.target.closest('button');
  if (!btn) return;
  const action = btn.dataset.action;
  if (action === 'clear') xoaHet();
  else if (action === 'equals') tinhKetQua();
  else if (btn.dataset.val) nhapKyTu(btn.dataset.val);
});

document.addEventListener('keydown', (e) => {
  if (/^[0-9+\-*/%.()]$/.test(e.key)) {
    nhapKyTu(e.key);
  } else if (e.key === 'Enter' || e.key === '=') {
    e.preventDefault();
    tinhKetQua();
  } else if (e.key === 'Escape' || e.key.toLowerCase() === 'c') {
    xoaHet();
  } else if (e.key === 'Backspace') {
    bieuThuc = bieuThuc.slice(0, -1);
    capNhatManHinh(bieuThuc ? undefined : '0');
  }
});
