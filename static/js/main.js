const panels = [...document.querySelectorAll('.fold-panel')];
let foldFrame = 0;
function sizeFolds(){
  panels.forEach((panel,index)=>{
    panel.style.setProperty('--fold-layer',index+1);
    // Tall galleries scroll fully before the next panel covers them.
    panel.style.setProperty('--fold-top',`${Math.min(24+index*14,innerHeight-panel.offsetHeight-24)}px`);
  });
  document.documentElement.classList.add('fold-ready');
  drawFolds();
}
function drawFolds(){
  foldFrame=0;
  panels.forEach((panel,index)=>{
    const next=panels[index+1];
    const amount=next?Math.max(0,Math.min(1,1-next.getBoundingClientRect().top/innerHeight)):0;
    panel.style.setProperty('--fold-scale',String(1-amount*.018));
    panel.style.setProperty('--fold-shadow',String(amount*.055));
  });
}
addEventListener('scroll',()=>{if(!foldFrame)foldFrame=requestAnimationFrame(drawFolds)},{passive:true});
addEventListener('resize',sizeFolds);
addEventListener('load',sizeFolds);
if(document.fonts)document.fonts.ready.then(sizeFolds);
const foldObserver=new ResizeObserver(sizeFolds);
panels.forEach(panel=>foldObserver.observe(panel));
sizeFolds();
