'use strict';

const dongHoEl = document.getElementById('dong-ho');
const loiChaoEl = document.getElementById('loi-chao');

function taoAnhSo(so) {
  const img = document.createElement('img');
  img.src = `images/0${so}.gif`;
  img.alt = String(so);
  img.height = 52;
  return img;
}

function taoHaiCham() {
  const img = document.createElement('img');
  img.src = 'images/haicham.gif';
  img.alt = ':';
  img.height = 52;
  return img;
}

function layLoiChao(gio) {
  if (gio < 12) return 'Chào buổi sáng!';
  if (gio < 18) return 'Chào buổi chiều!';
  return 'Chào buổi tối!';
}

function capNhat() {
  const now = new Date();
  const gio = now.getHours();
  const phut = now.getMinutes();
  const giay = now.getSeconds();

  const nodes = [
    taoAnhSo(Math.floor(gio / 10)),
    taoAnhSo(gio % 10),
    taoHaiCham(),
    taoAnhSo(Math.floor(phut / 10)),
    taoAnhSo(phut % 10),
    taoHaiCham(),
    taoAnhSo(Math.floor(giay / 10)),
    taoAnhSo(giay % 10)
  ];

  dongHoEl.replaceChildren(...nodes);
  loiChaoEl.textContent = layLoiChao(gio);
}

capNhat();
setInterval(capNhat, 1000);
