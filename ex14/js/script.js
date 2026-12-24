'use strict';

const KY_QUAN = [
  {
    ten: '1. Vịnh Hạ Long',
    moTa: 'Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.',
    anh: 'images/1-vinh-ha-long.jpg'
  },
  {
    ten: '2. Hang Sơn Đoòng',
    moTa: 'Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.',
    anh: 'images/2-son-doong.jpg'
  },
  {
    ten: '3. Thác Bản Giốc',
    moTa: 'Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.',
    anh: 'images/3-thac-ban-gioc.jpg'
  },
  {
    ten: '4. Fansipan',
    moTa: '“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai.',
    anh: 'images/4-fansipan.jpg'
  },
  {
    ten: '5. Đồng bằng sông Cửu Long',
    moTa: 'Vựa lúa, miệt vườn sông nước trù phú miền Nam.',
    anh: 'images/5-mekong.jpg'
  },
  {
    ten: '6. Động Phong Nha',
    moTa: 'Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.',
    anh: 'images/6-phong-nha.jpg'
  }
];

const luoiEl = document.getElementById('luoi-ky-quan');

function taoThe(item, index) {
  const article = document.createElement('article');
  article.className = 'the';

  const img = document.createElement('img');
  img.src = item.anh;
  img.alt = item.ten;
  img.width = 400;
  img.height = 150;
  img.decoding = 'async';
  if (index > 0) img.loading = 'lazy';

  const body = document.createElement('div');
  body.className = 'the-noi-dung';

  const h2 = document.createElement('h2');
  h2.textContent = item.ten;

  const p = document.createElement('p');
  p.textContent = item.moTa;

  body.append(h2, p);
  article.append(img, body);
  return article;
}

luoiEl.replaceChildren(...KY_QUAN.map(taoThe));
