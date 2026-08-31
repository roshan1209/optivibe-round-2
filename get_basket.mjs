import https from 'https';

async function fetchUnsplash(query) {
  return new Promise((resolve) => {
    https.get(`https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}&client_id=1M3sS_vD_f8yY1mI53t2n0E1v7z-tZ2Q6N3U3t7N9rY&per_page=5`, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const json = JSON.parse(data);
          resolve(json.results.map(r => r.id));
        } catch (e) {
          resolve([]);
        }
      });
    });
  });
}

fetchUnsplash('woven basket').then(console.log);
