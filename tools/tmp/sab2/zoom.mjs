import {launch,newPage,toStage,SHOTS} from './lib.mjs';
const b=await launch();const {page}=await newPage(b);await toStage(page);await page.waitForTimeout(1500);
await page.screenshot({path:SHOTS+'zoom_board.png',clip:{x:1040,y:80,width:290,height:70},scale:'device'});
await page.screenshot({path:SHOTS+'zoom_board_big.png',clip:{x:1040,y:80,width:290,height:70}});
await b.close();
