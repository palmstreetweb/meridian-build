import fs from 'fs';
import path from 'path';
import https from 'https';

// Load .env.local if it exists
const envPath = path.resolve(process.cwd(), '.env.local');
if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, 'utf-8');
  envContent.split('\n').forEach(line => {
    const match = line.match(/^\s*PEXELS_API_KEY\s*=\s*(.*)\s*$/);
    if (match) {
      process.env.PEXELS_API_KEY = match[1].trim().replace(/^['"]|['"]$/g, '');
    }
  });
}

const apiKey = process.env.PEXELS_API_KEY;

const [query, countStr, orientation, targetFolder] = process.argv.slice(2);
const count = parseInt(countStr, 10);

if (!query || isNaN(count) || !orientation || !targetFolder) {
  console.error('Usage: node scripts/fetch-images.mjs "<query>" <count> <orientation: landscape|portrait> <target_folder>');
  process.exit(1);
}

if (!apiKey) {
  console.error('Error: PEXELS_API_KEY not found in process environment or .env.local.');
  console.error('Please create a .env.local file in the project root with your PEXELS_API_KEY:');
  console.error('PEXELS_API_KEY=your_pexels_api_key_here');
  process.exit(1);
}

const headers = {
  'Authorization': apiKey,
  'User-Agent': 'MeridianBuildTemplateFetcher/1.0'
};

const url = `https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&per_page=${count}&orientation=${orientation}`;

console.log(`Searching Pexels for "${query}" (${count} ${orientation} images)...`);

https.get(url, { headers }, (res) => {
  let rawData = '';

  res.on('data', (chunk) => { rawData += chunk; });
  res.on('end', () => {
    try {
      if (res.statusCode !== 200) {
        throw new Error(`Pexels API responded with status ${res.statusCode}: ${rawData}`);
      }

      const parsedData = JSON.parse(rawData);
      const photos = parsedData.photos || [];

      if (photos.length === 0) {
        console.error(`No photos found for query: "${query}"`);
        process.exit(1);
      }

      // Ensure target directory exists
      const targetPath = path.resolve(process.cwd(), targetFolder);
      fs.mkdirSync(targetPath, { recursive: true });

      const folderName = path.basename(targetFolder);

      photos.forEach((photo, idx) => {
        const index = idx + 1;
        let filename = '';

        // Naming matches lib/content.ts keys
        if (folderName === 'hero') {
          filename = `hero-0${index}.jpg`;
        } else if (folderName === 'projects') {
          filename = `project-0${index}.jpg`;
        } else if (folderName === 'cta') {
          filename = `cta-builder.jpg`;
        } else if (folderName === 'history') {
          filename = `history-0${index}.jpg`;
        } else if (folderName === 'team') {
          filename = `team-0${index}.jpg`;
        } else {
          filename = `image-0${index}.jpg`;
        }

        const filePath = path.join(targetPath, filename);
        const imageUrl = photo.src.large2x || photo.src.large;

        console.log(`Downloading: ${imageUrl} -> ${filePath}`);

        https.get(imageUrl, (imgRes) => {
          if (imgRes.statusCode !== 200) {
            console.error(`Failed to download image ${index}: Status ${imgRes.statusCode}`);
            return;
          }
          const fileStream = fs.createWriteStream(filePath);
          imgRes.pipe(fileStream);
          fileStream.on('finish', () => {
            fileStream.close();
            console.log(`Saved: ${filename}`);
          });
        }).on('error', (err) => {
          console.error(`Error downloading image ${index}:`, err.message);
        });
      });
    } catch (e) {
      console.error('Error parsing response:', e.message);
      process.exit(1);
    }
  });
}).on('error', (err) => {
  console.error('Error searching Pexels:', err.message);
  process.exit(1);
});
