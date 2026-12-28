import {defineConfig,devices} from '@playwright/test';
export default defineConfig({
 testDir:'tests',testMatch:/.*\.spec\.mjs/,timeout:90_000,fullyParallel:false,workers:2,retries:process.env.CI?1:0,
 reporter:process.env.CI?[['list'],['github'],['json',{outputFile:'test-results/results.json'}]]:[['list']],
 /* The tests run against the test build (npm run build:test), served from a subfolder like GitHub Pages. */
 use:{baseURL:'http://localhost:4173/trade-desk/',serviceWorkers:'block'},
 webServer:[
  {command:'npx vite build && npx vite build --mode test && node tests/serve.mjs',env:{SERVE_DIR:'dist-test',PREFIX:'/trade-desk'},url:'http://localhost:4173/trade-desk/index.html',reuseExistingServer:false,timeout:180_000},
  /* the real production build (no test hook), for the offline and subfolder checks */
  {command:'node tests/serve.mjs',env:{SERVE_DIR:'dist',PREFIX:'/trade-desk',PORT:'4174'},url:'http://localhost:4174/trade-desk/index.html',reuseExistingServer:false,timeout:180_000}],
 projects:[
  {name:'escritorio',use:{viewport:{width:1366,height:900}}},
  {name:'celular',use:{...devices['Pixel 7']}},
  /* Safari (WebKit, as on iPhone) and Firefox: GitHub runs them on every push (PW_ALL=1, see
     .github/workflows/pruebas.yml). Locally only Chromium is installed. */
  ...(process.env.PW_ALL?[
   {name:'iphone',use:{...devices['iPhone 13']}},
   {name:'firefox',use:{...devices['Desktop Firefox'],viewport:{width:1366,height:900}}}]:[])
 ]
});
