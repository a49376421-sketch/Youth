const products=[
{name:"Shirt Jacket 1001",price:3200,img:"https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800"},
{name:"Button Cardigan 1002",price:2450,img:"https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=800"},
{name:"Knit Crewneck 1003",price:2350,img:"https://images.unsplash.com/photo-1611312449408-cece6aa65c3d?w=800"},
{name:"Bomber Jacket 1004",price:3750,img:"https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800"},
{name:"Zip Hoodie 1005",price:1950,img:"https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800"},
{name:"Henley Shirt 1006",price:1350,img:"https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800"},
{name:"Wide-Leg Pants 1007",price:1950,img:"https://images.unsplash.com/photo-1542272604-787c3835535d?w=800"},
{name:"Basic T-Shirt 1008",price:850,img:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800"},
{name:"Leather Shoes 1009",price:2450,img:"https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=800"},
{name:"Crew Socks 1010",price:300,img:"https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?w=800"},
{name:"Sweatpants 1011",price:1750,img:"https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=800"},
{name:"Winter Set 1012",price:3250,img:"https://images.unsplash.com/photo-1488161628813-04466f872be2?w=800"}
];
const cats=[
["WINTER 26'","https://images.unsplash.com/photo-1544923246-77307dd654cb?w=700"],
["JACKETS","https://images.unsplash.com/photo-1551028719-00167b16eac5?w=700"],
["KNITWEAR","https://images.unsplash.com/photo-1611312449408-cece6aa65c3d?w=700"],
["UNDER SHIRTS","https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=700"],
["WINTER SETS","https://images.unsplash.com/photo-1488161628813-04466f872be2?w=700"],
["HOODIES","https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=700"],
["PANTS","https://images.unsplash.com/photo-1542272604-787c3835535d?w=700"],
["SHOES","https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=700"]
];
let cart=[],wish=[];
const money=n=>"LE "+n.toLocaleString()+".00";
function card(p,i){return `<div class="card tilt">
<button class="heart" onclick="toggleWish(${i},this)">♡</button>
<img src="${p.img}" onclick="view(${i})">
<div class="cardInfo">${p.name}<p>${money(p.price)}</p></div>
<div class="sizes" id="s${i}"><button onclick="sel(this)">M</button><button onclick="sel(this)">L</button><button onclick="sel(this)">XL</button><button onclick="sel(this)">XXL</button></div>
<button class="add" onclick="add(${i})">ADD TO CART</button></div>`}
function show(){
featured.innerHTML=products.slice(0,4).map(card).join('');
grid.innerHTML=products.map(card).join('');
itemsCount.innerText=products.length+" items";
catGrid.innerHTML=cats.map(c=>`<div class="cat" onclick="goPage('shop')"><img src="${c[1]}"><p>${c[0]}</p></div>`).join('');
searchGrid.innerHTML=products.slice(0,4).map((p,i)=>`<div onclick="view(${i})"><img src="${p.img}">${p.name}<br>${money(p.price)}</div>`).join('');
bindTilt();
}
function showPage(p){
homePage.classList.toggle('hidden',p!=='home');
shopPage.classList.toggle('hidden',p!=='shop');
wishlistPage.classList.toggle('hidden',p!=='wishlist');
window.scrollTo(0,0);observeReveals();
}
function goPage(p){transition.classList.add('on');setTimeout(()=>{showPage(p);transition.classList.remove('on')},560)}
function go(id){showPage('home');setTimeout(()=>document.getElementById(id).scrollIntoView({behavior:'smooth'}),60)}
function sel(b){[...b.parentNode.children].forEach(x=>x.classList.remove('sel'));b.classList.add('sel')}
function add(i){
let size=document.querySelector(`#s${i} .sel`)?.innerText||"L";
cart.push({...products[i],size});update();
toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),1700);
setTimeout(openCart,620);
}
function toggleWish(i,b){
if(wish.includes(i)){wish=wish.filter(x=>x!==i);b.innerText="♡"}
else{wish.push(i);b.innerText="♥"}
wishItems.innerHTML=wish.length?wish.map(i=>`<p>${products[i].name} — ${money(products[i].price)}</p>`).join(''):
`<h2>Nothing saved yet</h2><button class="black" onclick="goPage('shop')">START SHOPPING</button>`;
}
function view(i){let p=products[i];
modalBody.innerHTML=`<div class="spinWrap"><img id="spinImg" src="${p.img}"></div>
<div class="spinHint">↔ اسحب الصورة يمين وشمال عشان تلف 360°</div>
<h2>${p.name}</h2><p>${money(p.price)}</p>
<button class="whiteBtn full" onclick="add(${i});modal.classList.remove('open')">ADD TO CART</button>`;
modal.classList.add('open');searchModal.classList.remove('open');
let img=document.getElementById('spinImg'),down=false,startX=0,rot=0;
img.onpointerdown=e=>{down=true;startX=e.clientX};
window.onpointerup=()=>down=false;
img.onpointermove=e=>{if(!down)return;rot+=(e.clientX-startX)*.7;startX=e.clientX;
img.style.transform=`rotateY(${rot}deg) scale(${1-Math.abs(Math.sin(rot*Math.PI/180))*.12})`};
}
function update(){
count.innerText=cart.length;
items.innerHTML=cart.map((p,i)=>`<div class="item"><img src="${p.img}">
<div><b>${p.name}</b><p>Size: ${p.size}</p><p>${money(p.price)}</p></div>
<button onclick="cart.splice(${i},1);update()">×</button></div>`).join('')||"<p>Your cart is empty</p>";
total.innerText="TOTAL: "+money(cart.reduce((a,p)=>a+p.price,0));
}
function openCart(){drawer.classList.add('open');overlay.classList.add('open')}
function closeCart(){drawer.classList.remove('open');overlay.classList.remove('open')}
function order(){window.open("https://wa.me/201000000000?text="+encodeURIComponent("I want to order:\n"+cart.map(p=>`- ${p.name} (${p.size}) ${money(p.price)}`).join("\n")))}
function calcSize(h,w){
if(!h||!w)return "اكتب طولك ووزنك الأول";
let bmi=w/((h/100)**2);
let size=bmi<20?"M":bmi<24?"L":bmi<28?"XL":"XXL";
if(h>188&&size==="M")size="L";
return `مقاسك الأقرب: ${size} ✦`;
}
function findSize(){sizeResult.innerText=calcSize(+height.value,+weight.value)}
function findSize2(){sizeResult2.innerText=calcSize(+height2.value,+weight2.value)}
function openSize(){sizeModal.classList.add('open')}
search.oninput=()=>{
let q=search.value.toLowerCase();
searchGrid.innerHTML=products.map((p,i)=>({p,i})).filter(x=>x.p.name.toLowerCase().includes(q))
.map(x=>`<div onclick="view(${x.i})"><img src="${x.p.img}">${x.p.name}<br>${money(x.p.price)}</div>`).join('');
};
const heroImgs=[
"https://images.unsplash.com/photo-1488161628813-04466f872be2?w=1600",
"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1600",
"https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=1600"
];
let hi=0;setInterval(()=>{hi=(hi+1)%heroImgs.length;heroImg.src=heroImgs[hi]},3800);
const msgs=["4 Branches across Cairo","Free delivery on orders over LE 6,000","14-Day Returns"];
let mi=0;setInterval(()=>{mi=(mi+1)%msgs.length;announce.innerText=msgs[mi]},3000);
let end=Date.now()+(2*24*3600+14*3600+32*60)*1000;
setInterval(()=>{
let d=Math.max(0,end-Date.now());
cd.innerText=String(Math.floor(d/86400000)).padStart(2,"0");
ch.innerText=String(Math.floor(d/3600000)%24).padStart(2,"0");
cm.innerText=String(Math.floor(d/60000)%60).padStart(2,"0");
cs.innerText=String(Math.floor(d/1000)%60).padStart(2,"0");
},1000);
function observeReveals(){
let ob=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('show')}),{threshold:.1});
document.querySelectorAll('.reveal').forEach(el=>ob.observe(el));
}
function bindTilt(){
document.querySelectorAll('.tilt').forEach(card=>{
card.onpointermove=e=>{
let r=card.getBoundingClientRect();
let x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
card.style.transform=`rotateY(${x*7}deg) rotateX(${-y*7}deg)`;
};
card.onpointerleave=()=>card.style.transform="";
});
}
document.querySelectorAll('.magnetic').forEach(el=>{
el.onpointermove=e=>{let r=el.getBoundingClientRect();
el.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.18}px,${(e.clientY-r.top-r.height/2)*.18}px)`};
el.onpointerleave=()=>el.style.transform="";
});
window.addEventListener('pointermove',e=>{
cursor.style.left=e.clientX+"px";cursor.style.top=e.clientY+"px";
cursor.classList.toggle('big',!!e.target.closest('button,a,.card,img'));
if(scrollY<innerHeight){
let x=(e.clientX/innerWidth-.5)*18,y=(e.clientY/innerHeight-.5)*12;
heroImg.parentNode.style.transform=`translate(${-x}px,${-y}px)`;
}
});
window.addEventListener('scroll',()=>{
let max=document.body.scrollHeight-innerHeight;
progress.style.width=(scrollY/max*100)+"%";
let story=document.getElementById('story');
if(story){
let r=story.getBoundingClientRect();
let p=Math.min(1,Math.max(0,-r.top/(story.offsetHeight-innerHeight)));
storyImg.style.transform=`scale(${1+p*.45}) translateY(${p*35}px)`;
if(p<.33){storySmall.innerText="01 / THE LOOK";storyTitle.innerHTML="Youth<br>Look"}
else if(p<.7){storySmall.innerText="02 / THE FIT";storyTitle.innerHTML="Clean<br>Cuts"}
else{storySmall.innerText="03 / THE DROP";storyTitle.innerHTML="Made To<br>Be Seen"}
}
});
let ls=document.getElementById('lookScroll'),ld=false,lx=0,sl=0;
ls.onpointerdown=e=>{ld=true;lx=e.clientX;sl=ls.scrollLeft};
window.addEventListener('pointerup',()=>ld=false);
ls.onpointermove=e=>{if(ld)ls.scrollLeft=sl-(e.clientX-lx)};

let cv=document.getElementById('particles'),ctx=cv.getContext('2d'),pts=[];
function resizeCanvas(){cv.width=cv.offsetWidth;cv.height=cv.offsetHeight}
resizeCanvas();addEventListener('resize',resizeCanvas);
for(let i=0;i<70;i++)pts.push({x:Math.random()*2000,y:Math.random()*1000,r:Math.random()*2+.4,s:Math.random()*.45+.12});
(function draw(){
ctx.clearRect(0,0,cv.width,cv.height);ctx.fillStyle="rgba(255,255,255,.75)";
pts.forEach(p=>{ctx.beginPath();ctx.arc(p.x%cv.width,p.y%cv.height,p.r,0,7);ctx.fill();p.y-=p.s;if(p.y<0)p.y=cv.height});
requestAnimationFrame(draw);
})();

let shirtColor="#151515",shirtColorName="Black",shirtRot=-18,shirtDown=false,shirtX=0;
function shade(hex,amt){
let n=parseInt(hex.slice(1),16);
let r=Math.min(255,Math.max(0,(n>>16)+amt));
let g=Math.min(255,Math.max(0,((n>>8)&255)+amt));
let b=Math.min(255,Math.max(0,(n&255)+amt));
return `rgb(${r},${g},${b})`;
}
function drawShirt(){
let c=document.getElementById('shirtCanvas');if(!c)return;
let x=c.getContext('2d');x.clearRect(0,0,700,700);
x.save();x.translate(350,350);
let scaleX=Math.cos(shirtRot*Math.PI/180);
x.scale(Math.max(.18,Math.abs(scaleX)),1);
let g=x.createLinearGradient(-230,0,230,0);
g.addColorStop(0,shade(shirtColor,-38));g.addColorStop(.32,shirtColor);
g.addColorStop(.52,shade(shirtColor,34));g.addColorStop(.74,shirtColor);
g.addColorStop(1,shade(shirtColor,-42));
x.fillStyle=g;x.beginPath();
x.moveTo(-82,-218);x.quadraticCurveTo(0,-178,82,-218);
x.lineTo(178,-176);x.lineTo(258,-62);x.lineTo(168,-8);
x.lineTo(168,238);x.quadraticCurveTo(0,258,-168,238);
x.lineTo(-168,-8);x.lineTo(-258,-62);x.lineTo(-178,-176);
x.closePath();x.fill();
x.strokeStyle="rgba(255,255,255,.22)";x.lineWidth=3;x.stroke();
x.beginPath();x.arc(0,-224,82,.15*Math.PI,.85*Math.PI);
x.strokeStyle=shade(shirtColor,-55);x.lineWidth=17;x.stroke();
x.fillStyle=scaleX>=0?"rgba(255,255,255,.92)":"rgba(255,255,255,.35)";
x.font="italic 54px Georgia";x.textAlign="center";
x.fillText(scaleX>=0?"Youth":"YOUTH",0,22);
x.font="600 15px Arial";x.fillText(scaleX>=0?"CAIRO":"EST. 2026",0,55);
for(let i=-130;i<=130;i+=26){
x.strokeStyle="rgba(0,0,0,.10)";x.lineWidth=7;
x.beginPath();x.moveTo(i,-145);x.quadraticCurveTo(i+18,40,i,232);x.stroke();
}
x.restore();
x.fillStyle="rgba(0,0,0,.35)";
x.beginPath();x.ellipse(350,625,190,24,0,0,7);x.fill();
}
let stage=document.getElementById('shirtStage');
stage.onpointerdown=e=>{shirtDown=true;shirtX=e.clientX};
window.addEventListener('pointerup',()=>shirtDown=false);
stage.onpointermove=e=>{
if(!shirtDown)return;
shirtRot+=(e.clientX-shirtX)*.65;shirtX=e.clientX;drawShirt();
};
document.querySelectorAll('.color').forEach(b=>b.onclick=()=>{
document.querySelectorAll('.color').forEach(x=>x.classList.remove('active'));
b.classList.add('active');shirtColor=b.dataset.color;shirtColorName=b.dataset.name;drawShirt();
});
document.querySelectorAll('#studioSizes button').forEach(b=>b.onclick=()=>{
document.querySelectorAll('#studioSizes button').forEach(x=>x.classList.remove('sel'));
b.classList.add('sel');
});
function addStudio(){
let size=document.querySelector('#studioSizes .sel').innerText;
cart.push({name:`Basic T-Shirt - ${shirtColorName}`,price:850,size,img:products[7].img});
update();toast.classList.add('show');
setTimeout(()=>toast.classList.remove('show'),1700);
setTimeout(openCart,620);
}
setInterval(()=>{if(!shirtDown){shirtRot+=.35;drawShirt()}},40);
drawShirt();

window.addEventListener('load',()=>setTimeout(()=>preloader.classList.add('done'),950));
show();update();observeReveals();

if("serviceWorker" in navigator){navigator.serviceWorker.register("service-worker.js")}
let deferredPrompt;
window.addEventListener("beforeinstallprompt",e=>{
e.preventDefault();deferredPrompt=e;installBtn.style.display="block";
});
installBtn.onclick=async()=>{deferredPrompt.prompt();await deferredPrompt.userChoice;installBtn.style.display="none"};