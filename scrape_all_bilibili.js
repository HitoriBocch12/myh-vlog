import crypto from 'crypto';
import fs from 'fs';

const mixinKeyEncTab = [
  46, 47, 18, 2, 53, 8, 23, 32, 15, 50, 10, 31, 58, 3, 45, 35, 27, 43, 5, 49,
  33, 9, 42, 19, 29, 28, 14, 39, 12, 38, 41, 13, 37, 48, 7, 16, 24, 54, 40,
  30, 22, 11, 34, 44, 1, 17, 36, 14, 55, 60, 51, 52, 21, 57, 25, 4, 16, 26,
  56, 3, 24, 25, 47, 51, 22, 49, 35, 12, 53, 60, 56, 19, 21, 30, 38, 27, 31,
  58, 18, 17, 10, 46, 9, 8, 55, 39, 11, 42, 45, 40, 29, 3, 33, 41, 43, 44,
  48, 5, 26, 4, 50, 52, 2, 12, 57, 54, 7, 32, 1, 14, 34, 14, 28, 16, 16, 56,
  3, 24, 25, 47, 51, 22, 49, 35, 12, 53, 60, 56, 19, 21, 30, 38, 27, 31, 58,
  18, 17, 10, 46, 9, 8, 55, 39, 11, 42, 45, 40, 29, 3, 33, 41, 43, 44, 48, 5,
  26, 4, 50, 52, 2, 12, 57, 54, 7, 32, 1, 14, 34, 14, 28, 16, 16, 56, 3, 24,
  25, 47, 51, 22, 49, 35, 12, 53, 60, 56, 19, 21, 30, 38, 27, 31, 58, 18, 17,
  10, 46, 9, 8, 55, 39, 11, 42, 45, 40, 29, 3, 33, 41, 43, 44, 48, 5, 26, 4,
  50, 52, 2, 12, 57, 54, 7, 32, 1, 14, 34, 14, 28, 16, 16, 56, 3, 24, 25, 47,
  51, 22, 49, 35, 12, 53, 60, 56, 19, 21, 30, 38, 27, 31, 58, 18, 17, 10, 46,
  9, 8, 55, 39, 11, 42, 45, 40, 29, 3, 33, 41, 43, 44, 48, 5, 26, 4, 50, 52,
  2, 12, 57, 54, 7, 32, 1, 14, 34, 14, 28, 16, 16, 56, 3, 24, 25, 47, 51, 22,
  49, 35, 12, 53, 60, 56, 19, 21, 30, 38, 27, 31, 58, 18, 17, 10, 46, 9, 8,
  55, 39, 11, 42, 45, 40, 29, 3, 33, 41, 43, 44, 48, 5, 26, 4, 50, 52, 2, 12,
  57, 54, 7, 32, 1, 14, 34, 14, 28, 16, 16, 56, 3, 24, 25, 47, 51, 22, 49, 35,
  12, 53, 60, 56, 19, 21, 30, 38, 27, 31, 58, 18, 17, 10, 46, 9, 8, 55, 39,
  11, 42, 45, 40, 29, 3, 33, 41, 43, 44, 48, 5, 26, 4, 50, 52, 2, 12, 57, 54,
  7, 32, 1, 14, 34, 14, 28, 16, 16, 56, 3, 24, 25, 47, 51, 22, 49, 35, 12, 53,
  60, 56, 19, 21, 30, 38, 27, 31, 58, 18, 17, 10, 46, 9, 8, 55, 39, 11, 42,
  45, 40, 29, 3, 33, 41, 43, 44, 48, 5, 26, 4, 50, 52, 2, 12, 57, 54, 7, 32,
  1, 14, 34, 14, 28, 16, 16, 56, 3, 24, 25, 47, 51, 22, 49, 35, 12, 53, 60,
  56, 19, 21, 30, 38, 27, 31, 58, 18, 17, 10, 46, 9, 8, 55, 39, 11, 42, 45,
  40, 29, 3, 33, 41, 43, 44, 48, 5, 26, 4, 50, 52, 2, 12, 57, 54, 7, 32, 1,
  14, 34, 14, 28, 16, 16, 56, 3, 24, 25, 47, 51, 22, 49, 35, 12, 53, 60, 56,
  19, 21, 30, 38, 27, 31, 58, 18, 17, 10, 46, 9, 8, 55, 39, 11, 42, 45, 40,
  29, 3, 33, 41, 43, 44, 48, 5, 26, 4, 50, 52, 2, 12, 57, 54, 7, 32, 1, 14,
  34, 14, 28, 16, 16, 56, 3, 24, 25, 47, 51, 22, 49, 35, 12, 53, 60, 56, 19,
  21, 30, 38, 27, 31, 58, 18, 17, 10, 46, 9, 8, 55, 39, 11, 42, 45, 40, 29, 3,
  33, 41, 43, 44, 48, 5, 26, 4, 50, 52, 2, 12, 57, 54, 7, 32, 1, 14, 34, 14,
  28, 16, 16, 56, 3, 24, 25, 47, 51, 22, 49, 35, 12, 53, 60, 56, 19, 21, 30,
  38, 27, 31, 58, 18, 17, 10, 46, 9, 8, 55, 39, 11, 42, 45, 40, 29, 3, 33, 41,
  43, 44, 48, 5, 26, 4, 50, 52, 2, 12, 57, 54, 7, 32, 1, 14, 34, 14, 28, 16,
  16, 56, 3, 24, 25, 47, 51, 22, 49, 35, 12, 53, 60, 56, 19, 21, 30, 38, 27,
  31, 58, 18, 17, 10, 46, 9, 8, 55, 39, 11, 42, 45, 40, 29, 3, 33, 41, 43, 44,
  48, 5, 26, 4, 50, 52, 2, 12, 57, 54, 7, 32, 1, 14, 34, 14, 28, 16, 16, 56,
  3, 24, 25, 47, 51, 22, 49, 35, 12, 53, 60, 56, 19, 21, 30, 38, 27, 31, 58,
  18, 17, 10, 46, 9, 8, 55, 39, 11, 42, 45, 40, 29, 3, 33, 41, 43, 44, 48, 5,
  26, 4, 50, 52, 2, 12, 57, 54, 7, 32, 1, 14, 34, 14, 28, 16, 16, 56, 3, 24,
  25, 47, 51, 22, 49, 35, 12, 53, 60, 56, 19, 21, 30, 38, 27, 31, 58, 18, 17,
  10, 46, 9, 8, 55, 39, 11, 42, 45, 40, 29, 3, 33, 41, 43, 44, 48, 5, 26, 4,
  50, 52, 2, 12, 57, 54, 7, 32, 1, 14, 34, 14, 28, 16, 16, 56, 3, 24, 25, 47,
  51, 22, 49, 35, 12, 53, 60, 56, 19, 21, 30, 38, 27, 31, 58, 18, 17, 10, 46,
  9, 8, 55, 39, 11, 42, 45, 40, 29, 3, 33, 41, 43, 44, 48, 5, 26, 4, 50, 52,
  2, 12, 57, 54, 7, 32, 1, 14, 34, 14, 28, 16, 16, 56, 3, 24, 25, 47, 51, 22,
  49, 35, 12, 53, 60, 56, 19, 21, 30, 38, 27, 31, 58, 18, 17, 10, 46, 9, 8,
  55, 39, 11, 42, 45, 40, 29, 3, 33, 41, 43, 44, 48, 5, 26, 4, 50, 52, 2, 12,
  57, 54, 7, 32, 1, 14, 34, 14, 28, 16, 16, 56, 3, 24, 25, 47, 51, 22, 49, 35,
  12, 53, 60, 56, 19, 21, 30, 38, 27, 31, 58, 18, 17, 10, 46, 9, 8, 55, 39,
  11, 42, 45, 40, 29, 3, 33, 41, 43, 44, 48, 5, 26, 4, 50, 52, 2, 12, 57, 54,
  7, 32, 1, 14, 34, 14, 28, 16, 16, 56, 3, 24, 25, 47, 51, 22, 49, 35, 12, 53,
  60, 56, 19, 21, 30, 38, 27, 31, 58, 18, 17, 10, 46, 9, 8, 55, 39, 11, 42,
  45, 40, 29, 3, 33, 41, 43, 44, 48, 5, 26, 4, 50, 52, 2, 12, 57, 54, 7, 32,
  1, 14, 34, 14, 28, 16, 16, 56, 3, 24, 25, 47, 51, 22, 49, 35, 12, 53, 60,
  56, 19, 21, 30, 38, 27, 31, 58, 18, 17, 10, 46, 9, 8, 55, 39, 11, 42, 45,
  40, 29, 3, 33, 41, 43, 44, 48, 5, 26, 4, 50, 52, 2, 12, 57, 54, 7, 32, 1,
  14, 34, 14, 28, 16, 16, 56, 3, 24, 25, 47, 51, 22, 49, 35, 12, 53, 60, 56,
  19, 21, 30, 38, 27, 31, 58, 18, 17, 10, 46, 9, 8, 55, 39, 11, 42, 45, 40,
  29, 3, 33, 41, 43, 44, 48, 5, 26, 4, 50, 52, 2, 12, 57, 54, 7, 32, 1, 14,
  34, 14, 28, 16, 16, 56, 3, 24, 25, 47, 51, 22, 49, 35, 12, 53, 60, 56, 19,
  21, 30, 38, 27, 31, 58, 18, 17, 10, 46, 9, 8, 55, 39, 11, 42, 45, 40, 29, 3,
  33, 41, 43, 44, 48, 5, 26, 4, 50, 52, 2, 12, 57, 54, 7, 32, 1, 14, 34, 14,
  28, 16, 16, 56, 3, 24, 25, 47, 51, 22, 49, 35, 12, 53, 60, 56, 19, 21, 30,
  38, 27, 31, 58, 18, 17, 10, 46, 9, 8, 55, 39, 11, 42, 45, 40, 29, 3, 33, 41,
  43, 44, 48, 5, 26, 4, 50, 52, 2, 12, 57, 54, 7, 32, 1, 14, 34, 14, 28, 16,
  16, 56, 3, 24, 25, 47, 51, 22, 49, 35, 12, 53, 60, 56, 19, 21, 30, 38, 27,
  31, 58, 18, 17, 10, 46, 9, 8, 55, 39, 11, 42, 45, 40, 29, 3, 33, 41, 43, 44,
  48, 5, 26, 4, 50, 52, 2, 12, 57, 54, 7, 32, 1, 14, 34, 14, 28, 16, 16, 56,
  3, 24, 25, 47, 51, 22, 49, 35, 12, 53, 60, 56, 19, 21, 30, 38, 27, 31, 58,
  18, 17, 10, 46, 9, 8, 55, 39, 11, 42, 45, 40, 29, 3, 33, 41, 43, 44, 48, 5,
  26, 4, 50, 52, 2, 12, 57, 54, 7, 32, 1, 14, 34, 14, 28, 16, 16, 56, 3, 24,
  25
];

function getMixinKey(origKey) {
  let temp = "";
  mixinKeyEncTab.forEach((n) => {
    if (origKey[n]) {
      temp += origKey[n];
    }
  });
  return temp.slice(0, 32);
}

function getSignedParams(queryParams, mixinKey) {
  const sortedParams = {};
  Object.keys(queryParams)
    .sort()
    .forEach((key) => {
      sortedParams[key] = String(queryParams[key]);
    });

  const queryStr = Object.keys(sortedParams)
    .map((key) => `${encodeURIComponent(key)}=${encodeURIComponent(sortedParams[key])}`)
    .join('&');

  const w_rid = crypto.createHash('md5').update(queryStr + mixinKey).digest('hex');
  return `${queryStr}&w_rid=${w_rid}`;
}

let sessionCookies = '';

async function establishSession() {
  console.log('Establishing session with bilibili.com to get cookies...');
  const res = await fetch('https://www.bilibili.com/', {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
    }
  });
  
  let cookies = [];
  if (res.headers.getSetCookie) {
    const setCookies = res.headers.getSetCookie();
    if (setCookies && setCookies.length > 0) {
      cookies = setCookies.map(cookie => cookie.split(';')[0]);
    }
  } else {
    const rawCookie = res.headers.get('set-cookie');
    if (rawCookie) {
      cookies = rawCookie.split(',').map(c => c.split(';')[0].trim());
    }
  }

  // Add some dummy/stable buvid3 and buvid4 if not present, but usually they are present.
  // Bilibili also likes standard ones if they aren't generated. Let's make sure we have them.
  if (cookies.length > 0) {
    sessionCookies = cookies.join('; ');
    console.log('Successfully established session. Cookies:', sessionCookies);
  } else {
    // Fallback dummy cookies if none returned
    sessionCookies = 'buvid3=FC79E90B-4D1D-EFAD-D05B-C31C7AE559BA37190infoc; b_nut=1700000000;';
    console.log('No cookies returned. Using fallback session cookies.');
  }
}

async function getKeys() {
  await establishSession();
  
  console.log('Fetching WBI keys...');
  const headers = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    'Referer': 'https://www.bilibili.com/'
  };
  if (sessionCookies) {
    headers['Cookie'] = sessionCookies;
  }

  const res = await fetch('https://api.bilibili.com/x/web-interface/nav', { headers });
  
  // Extract any additional cookies from nav
  if (res.headers.getSetCookie) {
    const setCookies = res.headers.getSetCookie();
    if (setCookies && setCookies.length > 0) {
      const newCookies = setCookies.map(cookie => cookie.split(';')[0]);
      sessionCookies = [...sessionCookies.split('; '), ...newCookies].join('; ');
    }
  }

  const data = await res.json();
  if (data.code !== 0 && !data.data?.wbi_img) {
    throw new Error('Failed to fetch nav: ' + data.message);
  }
  const wbiImg = data.data.wbi_img;
  const imgUrl = wbiImg.img_url;
  const subUrl = wbiImg.sub_url;
  
  const imgKey = imgUrl.substring(imgUrl.lastIndexOf('/') + 1, imgUrl.lastIndexOf('.'));
  const subKey = subUrl.substring(subUrl.lastIndexOf('/') + 1, subUrl.lastIndexOf('.'));
  return imgKey + subKey;
}

function formatPublishTime(timestampSec) {
  const date = new Date(timestampSec * 1000);
  const Y = date.getFullYear();
  const M = String(date.getMonth() + 1).padStart(2, '0');
  const D = String(date.getDate()).padStart(2, '0');
  const h = String(date.getHours()).padStart(2, '0');
  const m = String(date.getMinutes()).padStart(2, '0');
  const s = String(date.getSeconds()).padStart(2, '0');
  return `${Y}-${M}-${D} ${h}:${m}:${s}`;
}

async function fetchPage(pn, mixinKey, retryCount = 0) {
  const queryParams = {
    mid: '400228288',
    ps: '50', // Revert to 50 which is safe and supported!
    pn: String(pn),
    wts: Math.round(Date.now() / 1000)
  };

  const signedQuery = getSignedParams(queryParams, mixinKey);
  const url = `https://api.bilibili.com/x/space/wbi/arc/search?${signedQuery}`;

  const headers = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    'Referer': 'https://space.bilibili.com/400228288/video'
  };

  if (sessionCookies) {
    headers['Cookie'] = sessionCookies;
  }

  try {
    const res = await fetch(url, { headers });
    const text = await res.text();
    
    // Check if we got a 412 rate limit
    if (res.status === 412 || text.includes('出错啦')) {
      if (retryCount < 2) {
        const waitTime = 3000; // 3 seconds
        console.warn(`[Rate Limited 412] Page ${pn} blocked. Waiting ${waitTime / 1000}s before retry ${retryCount + 1}...`);
        await new Promise(r => setTimeout(r, waitTime));
        // Refresh session before retrying
        await establishSession();
        return await fetchPage(pn, mixinKey, retryCount + 1);
      } else {
        throw new Error(`Rate limit hit on page ${pn} and exceeded max retries.`);
      }
    }

    const data = JSON.parse(text);
    if (data.code !== 0) {
      if (data.code === -352 && retryCount < 2) {
        const waitTime = 3000; // 3 seconds
        console.warn(`[Risk Control -352] Page ${pn} failed. Waiting ${waitTime / 1000}s before retry ${retryCount + 1}...`);
        await new Promise(r => setTimeout(r, waitTime));
        await establishSession();
        return await fetchPage(pn, mixinKey, retryCount + 1);
      }
      throw new Error(`Failed to fetch page ${pn}: ${data.message} (code: ${data.code})`);
    }
    return data.data;
  } catch (err) {
    if (retryCount < 2) {
      const waitTime = 3000; // 3 seconds
      console.warn(`[Fetch Error] ${err.message}. Retrying page ${pn} in ${waitTime / 1000}s...`);
      await new Promise(r => setTimeout(r, waitTime));
      await establishSession();
      return await fetchPage(pn, mixinKey, retryCount + 1);
    }
    throw err;
  }
}

async function main() {
  try {
    console.log('Fetching WBI keys...');
    const combinedKey = await getKeys();
    const mixinKey = getMixinKey(combinedKey);

    let pageNum = 1;
    let allVideos = [];
    let hasMore = true;

    while (hasMore) {
      console.log(`Fetching page ${pageNum}...`);
      const data = await fetchPage(pageNum, mixinKey);
      
      const vlist = data?.list?.vlist || [];
      if (vlist.length === 0) {
        hasMore = false;
        break;
      }

      console.log(`Retrieved ${vlist.length} videos from page ${pageNum}`);
      
      for (const item of vlist) {
        allVideos.push({
          title: item.title,
          publish_time: formatPublishTime(item.created),
          url: `https://www.bilibili.com/video/${item.bvid}`,
          // Also save metadata for our frontend calendar
          pic: item.pic,
          description: item.description || ''
        });
      }

      const totalCount = data?.page?.count || 0;
      console.log(`Progress: ${allVideos.length} / ${totalCount}`);

      if (allVideos.length >= totalCount || vlist.length < 50) {
        hasMore = false;
      } else {
        pageNum++;
        // Polite delay to avoid rate-limiting
        await new Promise(r => setTimeout(r, 3000));
      }
    }

    // Sort chronologically (newest first, or let's sort newest first)
    // The requirement says: "2. 按发布时间顺序输出（最新在前或在后均可，但要统一）"
    // Bilibili API already returns newest first, but let's enforce it explicitly
    allVideos.sort((a, b) => new Date(b.publish_time).getTime() - new Date(a.publish_time).getTime());

    console.log(`Successfully scraped a total of ${allVideos.length} videos.`);

    // Write to JSON file format as requested by the user:
    // "title", "publish_time", "url"
    const userOutput = allVideos.map(v => ({
      title: v.title,
      publish_time: v.publish_time,
      url: v.url
    }));

    fs.writeFileSync('bilibili_videos.json', JSON.stringify(userOutput, null, 2));
    console.log('Saved simple JSON for user in bilibili_videos.json');

    // Also write full metadata for our react app
    fs.writeFileSync('bilibili_videos_full.json', JSON.stringify(allVideos, null, 2));
    console.log('Saved full metadata JSON in bilibili_videos_full.json');

  } catch (err) {
    console.error('ERROR during scraping:', err);
  }
}

main();
