import https from 'https';

async function fetchPexels(query) {
  return new Promise((resolve) => {
    https.get(`https://www.pexels.com/search/${encodeURIComponent(query)}/`, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        const match = data.match(/https:\/\/images\.pexels\.com\/photos\/\d+\/pexels-photo-\d+\.jpeg/);
        resolve(match ? match[0] + '?auto=compress&cs=tinysrgb&w=600' : null);
      });
    }).on('error', () => resolve(null));
  });
}

const queries = [
  'bamboo cup', 'woven basket', 'tote bag', 'welcome mat', 'jute bag',
  'bamboo toothbrush', 'takeaway box', 'wallet', 'desk organizer',
  'cork texture', 'wooden cutlery', 'wooden tray', 'notebook',
  'hanging planter', 'pouch'
];

async function run() {
  for (const q of queries) {
    const url = await fetchPexels(q);
    console.log(`Query: ${q} -> ${url}`);
  }
}
run();
