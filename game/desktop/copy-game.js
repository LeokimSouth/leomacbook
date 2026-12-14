// game/nyang-fishing 폴더를 app/ 로 복사 (데스크톱 빌드용)
const fs=require('fs'),path=require('path');
const src=path.join(__dirname,'..','nyang-fishing'),dst=path.join(__dirname,'app');
fs.rmSync(dst,{recursive:true,force:true});
fs.cpSync(src,dst,{recursive:true,filter:p=>!/\.(md)$/.test(p)||/OFL/.test(p)});
console.log('copied',src,'->',dst);
