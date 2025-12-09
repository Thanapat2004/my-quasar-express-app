import 'dotenv/config';

const url = process.env.DATABASE_URL;
console.log(`DATABASE_URL: '${url}'`);
console.log(`Length: ${url?.length}`);
console.log(`First char code: ${url?.charCodeAt(0)}`);
