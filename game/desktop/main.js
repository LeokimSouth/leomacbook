// 냥이 운빨 낚시 - 데스크톱(Electron) 실행 파일
const {app,BrowserWindow,protocol,net,Menu}=require('electron');
const path=require('path');const {pathToFileURL}=require('url');
// app:// 프로토콜: localStorage(저장)와 이미지 로딩이 웹과 똑같이 동작하게
protocol.registerSchemesAsPrivileged([{scheme:'app',privileges:{standard:true,secure:true,supportFetchAPI:true}}]);
function createWindow(){
  const win=new BrowserWindow({width:1280,height:720,minWidth:640,minHeight:360,backgroundColor:'#06121c',title:'냥이 운빨 낚시',autoHideMenuBar:true,
    webPreferences:{contextIsolation:true,sandbox:true,backgroundThrottling:false}});
  win.loadURL('app://game/index.html');
  win.webContents.on('before-input-event',(e,i)=>{
    if(i.type==='keyDown'&&(i.key==='F11'||(i.alt&&i.key==='Enter'))){win.setFullScreen(!win.isFullScreen());e.preventDefault()}
    if(i.type==='keyDown'&&i.key==='Escape'&&win.isFullScreen()){win.setFullScreen(false)}
  });
  win.webContents.setWindowOpenHandler(()=>({action:'deny'}));
}
app.whenReady().then(()=>{
  Menu.setApplicationMenu(null);
  const root=path.join(__dirname,'app');
  protocol.handle('app',req=>{const u=new URL(req.url);let p=decodeURIComponent(u.pathname);const f=path.normalize(path.join(root,p));
    if(!f.startsWith(root))return new Response('no',{status:403});return net.fetch(pathToFileURL(f).toString())});
  createWindow();
  app.on('activate',()=>{if(BrowserWindow.getAllWindows().length===0)createWindow()});
});
app.on('window-all-closed',()=>{if(process.platform!=='darwin')app.quit()});
