import {defineConfig} from '@playwright/test';
export default defineConfig({
 testDir:'./e2e',testMatch:'*.spec.mjs',timeout:90000,globalTimeout:360000,workers:2,retries:0,
 reporter:[['list'],['html',{open:'never'}]],
 use:{baseURL:'http://127.0.0.1:3000',trace:'retain-on-failure'},
 projects:[
  {name:'mobile-390',use:{viewport:{width:390,height:844},browserName:'chromium'}},
  {name:'desktop-1280',use:{viewport:{width:1280,height:900},browserName:'chromium'}},
 ],
 webServer:{command:'npm run start -- --hostname 127.0.0.1',url:'http://127.0.0.1:3000',reuseExistingServer:false,timeout:90000},
});
