const https = require('https');

async function checkUrl(url) {
  return new Promise((resolve) => {
    https.get(url, (res) => {
      resolve(res.statusCode === 200 || res.statusCode === 302);
    }).on('error', () => resolve(false));
  });
}

const candidates = [
  '1550508129-61f654b525db', '1528698827591-e19ccd7bc23d',
  '1597818447883-9b19dfb7d8b5', '1589136152150-1c05d7616682',
  '1622560480605-d83c853bc5c3', '1607613009820-a29f4bea359a',
  '1542601906990-b4d3fb778b09', '1459411552884-841db9b3cc2a',
  '1555041469-a586c61ea9bc', '1497250681960-ef046c08a56e',
  '1523348837708-15d4a09af1e8', '1508020963102-c6c74fb9fb91',
  '1511497584788-876760111969', '1464822759023-fed622ff2c3b',
  '1518531933037-91b2f5f228cb', '1534438327276-14e5300c3a48',
  '1473396413399-66f7353908f6', '1466692476971-a9616218a543',
  '1490730141103-6cac27aaab94', '1491895200222-0fc4a4c35e18',
  '1513694203232-719a280e022f', '1505691938895-1758d7feb511',
  '1507133759556-ce661a5c6f62', '1511208687438-2c3f5076ba6a',
  '1523293836414-f04746f1b8bb', '1490218766179-813c9e6ce54b',
  '1487700160041-babef9c3cb55'
];

async function run() {
  const valid = [];
  for (let id of candidates) {
    const isOk = await checkUrl('https://images.unsplash.com/photo-' + id);
    if (isOk) valid.push(id);
  }
  console.log(valid.join('\n'));
}

run();
