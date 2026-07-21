let rubies=+localStorage.rubies||0;
let value=+localStorage.value||1;
let level=+localStorage.level||1;
let cost=+localStorage.cost||15;
let clicks=+localStorage.clicks||0;
let earned=+localStorage.earned||0;

const R=id=>document.getElementById(id);
const coin=R('coin');

function save(){
localStorage.rubies=rubies;
localStorage.value=value;
localStorage.level=level;
localStorage.cost=cost;
localStorage.clicks=clicks;
localStorage.earned=earned;
}
function update(){
R('rubies').textContent=rubies;
R('coinLevel').textContent='Level '+level;
R('coinValue').textContent=value+' Ruby / Click';
R('upgradeCost').textContent=cost;
R('clicks').textContent=clicks;
R('earned').textContent=earned;
R('upgradeBtn').disabled=rubies<cost;
R('upgradeBtn').style.opacity=rubies<cost?.5:1;
const icons=['🪙','🥈','🥇','💎','🔮','🌌'];
coin.textContent=icons[Math.min(level-1,icons.length-1)];
save();
}
coin.onclick=e=>{
rubies+=value; earned+=value; clicks++;
const f=document.createElement('div');
f.className='float';
f.textContent='+'+value;
f.style.left=e.clientX+'px';
f.style.top=e.clientY+'px';
R('floating').appendChild(f);
setTimeout(()=>f.remove(),900);
update();
};
R('upgradeBtn').onclick=()=>{
if(rubies<cost)return;
rubies-=cost;
cost*=2;
value*=2;
level++;
update();
};
update();