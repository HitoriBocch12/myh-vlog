import fs from 'fs';

function main() {
  const fullData = JSON.parse(fs.readFileSync('bilibili_videos_full.json', 'utf8'));
  console.log(`Loaded ${fullData.length} videos from full metadata JSON.`);

  const formattedVideos = fullData.map((v, index) => {
    const dateOnly = v.publish_time.split(' ')[0]; // Extract YYYY-MM-DD
    return {
      id: String(index + 1),
      title: v.title,
      date: dateOnly,
      bilibiliUrl: v.url,
      coverUrl: v.pic,
      description: v.description || ''
    };
  });

  const fileContent = `import { Video } from "./types";

export const INITIAL_VIDEOS: Video[] = ${JSON.stringify(formattedVideos, null, 2)};
`;

  fs.writeFileSync('src/data.ts', fileContent, 'utf8');
  console.log('Successfully wrote real scraped video data to src/data.ts!');
}

main();
