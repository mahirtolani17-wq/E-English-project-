import fs from 'fs';

const urls = [
    'https://ibb.co/Df07D2FL',
    'https://ibb.co/Y4LC0Zd2',
    'https://ibb.co/wFmz0g13',
    'https://ibb.co/0pvVRfLn',
    'https://ibb.co/7JVYn55L',
    'https://ibb.co/JWpdFfF6',
    'https://ibb.co/DPXK3BtW',
    'https://ibb.co/8D0QYX4V',
    'https://ibb.co/Rp7vgrkF',
    'https://ibb.co/TBzwSPf3',
    'https://ibb.co/vvHdqhSG',
    'https://ibb.co/k66gd4mT',
    'https://ibb.co/xqJqpCCT'
];

async function fetchImages() {
    const results = [];
    for (const url of urls) {
        const res = await fetch(url);
        const html = await res.text();
        const match = html.match(/<meta property="og:image" content="([^"]+)"/);
        if (match) {
            results.push(match[1]);
        }
    }
    console.log(results.join('\n'));
}

fetchImages();
