import {defineConfig,devices} from '@playwright/test';
export default defineConfig({
 testDir:'tests',testMatch:/.*\.spec\.mjs/,timeout:90_000,fullyParallel:false,workers:2,reporter:[['list']],
 /* The tests run against the test build (npm run build:test), served from a subfolder like GitHub Pages. */
 use:{baseURL:'http://localhost:4173/trade-desk/',serviceWorkers:'block'},
 webServer:[
  {command:'npx vite build && npx vite build --mode test && node tests/serve.mjs',env:{SERVE_DIR:'dist-test',PREFIX:'/trade-desk'},url:'http://localhost:4173/trade-desk/index.html',reuseExistingServer:false,timeout:180_000},
  /* the real production build (no test hook), for the offline and subfolder checks */
  {command:'node tests/serve.mjs',env:{SERVE_DIR:'dist',PREFIX:'/trade-desk',PORT:'4174'},url:'http://localhost:4174/trade-desk/index.html',reuseExistingServer:false,timeout:180_000}],
 projects:[
  {name:'escritorio',use:{viewport:{width:1366,height:900}}},
  {name:'celular',use:{...devices['Pixel 7']}}
 ]
});
