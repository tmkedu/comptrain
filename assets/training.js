(() => {
const minutes=document.querySelector('#minutes'), clock=document.querySelector('#clock'), message=document.querySelector('#timer-message'), start=document.querySelector('#start'), pause=document.querySelector('#pause');
let remaining=600, deadline=0, interval=null;
function draw(){clock.textContent=`${String(Math.floor(remaining/60)).padStart(2,'0')}:${String(remaining%60).padStart(2,'0')}`;}
function stop(){clearInterval(interval);interval=null;start.disabled=false;pause.disabled=true;minutes.disabled=false;}
function reset(){stop();const n=Number(minutes.value);if(!Number.isInteger(n)||n<1||n>180){message.textContent='請輸入 1 到 180 的整數分鐘。';start.disabled=true;return;}remaining=n*60;message.textContent='';start.textContent='開始';draw();}
minutes.addEventListener('input',reset);
start.onclick=()=>{if(interval||remaining<=0)return;deadline=Date.now()+remaining*1000;start.disabled=true;pause.disabled=false;minutes.disabled=true;message.textContent='計時中';interval=setInterval(()=>{remaining=Math.max(0,Math.ceil((deadline-Date.now())/1000));draw();if(!remaining){stop();start.disabled=true;message.textContent='時間到！請回顧這次練習成果。';}},200);};
pause.onclick=()=>{remaining=Math.max(0,Math.ceil((deadline-Date.now())/1000));stop();draw();start.textContent='繼續';message.textContent='已暫停';};document.querySelector('#reset').onclick=reset;
})();