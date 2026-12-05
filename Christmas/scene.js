import * as T from 'three';
import {parentsHouse} from './parents.js';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';

const $=s=>document.querySelector(s), canvas=$('canvas'), scene=new T.Scene();
let renderer;
try {renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true});}
catch(e){$('#error').hidden=false;throw e}
const camera=new T.OrthographicCamera(-9,9,6,-6,.1,100), orbit=new OrbitControls(camera,canvas);
orbit.enablePan=false;orbit.minZoom=.65;orbit.maxZoom=2.8;orbit.maxPolarAngle=Math.PI*.48;orbit.minPolarAngle=.12;
function home(){camera.position.set(3.2,10.6,17);orbit.target.set(0,1.15,0);camera.zoom=1;camera.updateProjectionMatrix();orbit.update()}
home();
new ResizeObserver(()=>{let w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;let a=w/h,v=Math.max(4.65,9.25/a);Object.assign(camera,{left:-v*a,right:v*a,top:v,bottom:-v});camera.updateProjectionMatrix();renderer.setPixelRatio(Math.min(1.75,devicePixelRatio));renderer.setSize(w,h,false)}).observe(canvas);
renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;
const studio=new RoomEnvironment(),probe=new T.PMREMGenerator(renderer);
scene.environment=probe.fromScene(studio,.035).texture;scene.environmentIntensity=.38;studio.dispose();probe.dispose();
scene.add(new T.HemisphereLight(0xdce9ff,0xb78975,1.05));
const sun=new T.DirectionalLight(0xffddb4,2.35);sun.position.set(-5,10,7);scene.add(sun);
const rim=new T.DirectionalLight(0xb9d8ff,1.2);rim.position.set(3,5,-7);scene.add(rim);
function swatch(paint){let c=document.createElement('canvas');c.width=c.height=128;paint(c.getContext('2d'));let tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;return tex}
const grain=swatch(c=>{c.fillStyle='#fffbf5';c.fillRect(0,0,128,128);c.strokeStyle='#7f55252c';for(let i=0;i<42;i++){let y=i*3.1;c.beginPath();c.moveTo(0,y);for(let x=0;x<=128;x+=4)c.lineTo(x,y+1.6*Math.sin(x*.049+i*.82)+.7*Math.sin(x*.098+i));c.stroke()}});
const timber=new Set([0xbb815c,0xc89068,0xb8805d,0xc78b63,0xb88b68,0xbe9472,0xb5896c,0x815341,0x6a4637]);
const shadowTex=swatch(c=>{const g=c.createRadialGradient(64,64,3,64,64,63);g.addColorStop(0,'rgba(49,31,35,.40)');g.addColorStop(.52,'rgba(49,31,35,.19)');g.addColorStop(1,'rgba(49,31,35,0)');c.fillStyle=g;c.fillRect(0,0,128,128)});
const shade=new T.MeshBasicMaterial({map:shadowTex,transparent:true,depthWrite:false}),patch=new T.PlaneGeometry(1,1);
function under(p,x,z,w,d,y=.06){const m=new T.Mesh(patch,shade);p.add(m);m.rotation.x=-Math.PI/2;m.position.set(x,y,z);m.scale.set(w,d,1);return m}
const mats=new Map(),cube=new T.BoxGeometry();
function group(p,x=0,y=0,z=0){const g=new T.Group();p.add(g);g.position.set(x,y,z);return g}
function mesh(p,geo,color,x,y,z){if(!mats.has(color)){let polished=color===0xbbc5c8||color===0xf5bd69,auto=color===0x101419;
mats.set(color,new T.MeshStandardMaterial({color,roughness:auto?.19:polished?.28:.76,metalness:auto?.48:polished?.58:0,map:timber.has(color)?grain:null}))}const m=new T.Mesh(geo,mats.get(color));m.position.set(x,y,z);p.add(m);return m}
function box(p,x,y,z,w,h,d,c){let m=mesh(p,cube,c,x,y,z);m.scale.set(w,h,d);return m}
const round=(p,x,y,z,r,h,c,n=12)=>mesh(p,new T.CylinderGeometry(r,r,h,n),c,x,y,z);
const sphere=new T.SphereGeometry(1,24,16);
function egg(p,x,y,z,w,h,d,c){let m=mesh(p,sphere,c,x,y,z);m.scale.set(w/2,h/2,d/2);return m}
function cushion(p,x,y,z,w,h,d,c){return mesh(p,new RoundedBoxGeometry(w,h,d,4,Math.min(.11,h*.24)),c,x,y,z)}
const pine=0x245d50,red=0xb43e4e,gold=0xf5bd69,cream=0xffeac6,wood=0x815341,ink=0x293443;
const room=group(scene);
const halfWidth=8,width=2*halfWidth;
box(room,0,-.31,0,width+.25,.47,7.65,0x563e3c);box(room,0,-.105,0,width+.17,.09,7.57,gold);
for(let r=0;r<15;r++){let z=-3.5+r*.5;for(let x=-halfWidth;x<halfWidth;){let w=Math.min(r%2&&x===-halfWidth?1:2,halfWidth-x);box(room,x+w/2,-.035,z,w-.016,.07,.485,[0xbb815c,0xc89068,0xb8805d,0xc78b63][(r+Math.floor(x+halfWidth))%4]);x+=w}}
const wall=group(room,0,0,-3.76);box(wall,0,1.67,0,width,3.34,.16,0x598480);
box(wall,0,.53,.11,width,1.06,.1,0x3e665e);for(let i=-halfWidth;i<=halfWidth;i++)box(wall,i,.53,.18,.06,1.02,.08,0x729187);
for(let y of [.12,1.05,3.32])box(wall,0,y,.16,width,.10,.12,cream);
function windowAt(x){box(wall,x,2.08,.18,2.6,1.9,.12,wood);box(wall,x,2.08,.27,2.34,1.64,.08,0x314d70);
for(let i=0;i<20;i++)box(wall,x-1.08+((i*37)%109)/51,1.36+(i*29%79)/54,.325,.035,.038,.015,cream);
for(let a of [-1,0,1])box(wall,x+a*1.17,2.08,.35,.08,1.75,.1,cream);box(wall,x,2.05,.35,2.42,.07,.1,cream);box(wall,x,1.18,.38,2.68,.12,.28,cream)}
windowAt(4.05);
const glass=new T.MeshPhysicalMaterial({color:0xb8e0de,transparent:true,opacity:.20,roughness:.12,metalness:.18,depthWrite:false});
const glassX=-halfWidth+.04;
for(let i=0;i<4;i++){let pane=new T.Mesh(cube,glass);pane.scale.set(.045,3.04,1.79);pane.position.set(glassX,1.64,-2.79+i*1.86);room.add(pane)}
for(let i=0;i<=4;i++)box(room,glassX,1.62,-3.72+i*1.86,.075,3.25,.065,0x405e60);
for(let y of [.10,3.22])box(room,glassX,y,0,.11,.08,7.48,0xb5aa8b);
box(room,3.27,.02,-.58,4.85,.04,4.46,0x677c76);
function gift(p,x,y,z,c,r=gold){let g=group(p,x,y,z);box(g,0,.18,0,.46,.36,.4,c);box(g,0,.19,0,.075,.39,.41,r);box(g,0,.37,0,.47,.035,.075,r);for(let k of [-1,1])box(g,k*.073,.415,0,.14,.065,.09,r).rotation.z=k*.45;return g}
const tree=group(room,-halfWidth+1.35,0,-2.62);round(tree,0,.36,0,.28,.7,wood);
const bulbs=[];for(let j=0;j<5;j++){let radius=1.27-j*.21,y=.42+j*.56;mesh(tree,new T.ConeGeometry(radius,1.6-j*.13,8),[0x20503f,0x28684c,0x357951,0x398356,0x498e60][j],0,y+.72-j*.065,0);
for(let i=0;i<12;i++){let a=i*Math.PI/6+j*.4,k=radius*.89;const m=mesh(tree,sphere,[gold,0xff7662,0xffdf8d,0xb1e5e3][(i+j)%4],k*Math.cos(a),y+.18+.07*Math.sin(2*a),k*Math.sin(a));m.scale.setScalar(.074);bulbs.push(m)}}
const wire=[];for(let i=0;i<=200;i++){let u=i/200,a=u*Math.PI*10,r=1.24*(1-u)+.06;wire.push(new T.Vector3(r*Math.cos(a),.55+u*2.83,r*Math.sin(a)))}mesh(tree,new T.TubeGeometry(new T.CatmullRomCurve3(wire),180,.015,5,false),gold,0,0,0);
const star=new T.Shape();for(let i=0;i<10;i++){let a=i*Math.PI/5+Math.PI/2,r=i%2?.15:.34;star[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}star.closePath();mesh(tree,new T.ExtrudeGeometry(star,{depth:.07,bevelEnabled:false}),gold,0,3.72,0);
gift(tree,-.6,0,.65,red);gift(tree,.62,0,.59,0x5ca7a1);
box(room,-2,.014,.45,4.5,.025,3.7,0x913e4e);box(room,-2,.03,.45,4.23,.015,3.42,gold);box(room,-2,.044,.45,4.06,.014,3.24,0xa34b55);
const couch=group(room,-2.45,0,2.87);
const upholstery={base:0xe6e1dc,sides:0xf4f1ed,seat:0xfffdfa};
cushion(couch,0,.30,0,4.58,.44,1.20,upholstery.base);cushion(couch,0,.79,.48,4.55,.76,.25,upholstery.sides);
for(let x of [-1.52,0,1.52])cushion(couch,x,.52,-.04,1.48,.18,1.02,upholstery.seat);
cushion(couch,-1.55,.30,-1.04,1.48,.44,1.34,upholstery.base);cushion(couch,-1.55,.52,-1.04,1.46,.18,1.30,upholstery.seat);
for(let x of [-2.26,2.26])cushion(couch,x,.66,0,.18,.45,1.20,upholstery.sides);
for(const x of [-1.68,1.68])cushion(couch,x,.78,.27,.54,.49,.19,red).rotation.z=x*.12;
const stairX=-2.45;
for(let i=0;i<3;i++){let h=(i+1)*.15,z=1.33+i*.37;cushion(room,stairX,h/2,z,.66,h,.39,0xd78ba5);cushion(room,stairX,h+.017,z,.67,.035,.40,0xffbbcd)}
const tv=group(room,-1.78,0,-3.25);tv.scale.set(1.23,1.23,1);
box(tv,0,.43,0,2.22,.19,.64,wood);for(let x of [-.88,.88])box(tv,x,.19,0,.13,.38,.42,wood);
box(tv,0,.65,0,.15,.38,.15,ink);box(tv,0,1.32,0,1.88,1.12,.13,ink);
const screen=document.createElement('canvas');screen.width=112;screen.height=64;const ctx=screen.getContext('2d'),texture=new T.CanvasTexture(screen);texture.magFilter=T.NearestFilter;texture.minFilter=T.NearestFilter;texture.colorSpace=T.SRGBColorSpace;
let display=new T.Mesh(new T.PlaneGeometry(1.75,1),new T.MeshBasicMaterial({map:texture}));display.position.set(0,1.32,.074);tv.add(display);
box(tv,1.23,.45,.05,.22,.83,.44,ink);for(let x of [1.1,1.36])box(tv,x,.49,.05,.07,.9,.49,0xebeff1);
function speaker(x,z,h,yaw){const g=group(room,x,0,z);g.rotation.y=yaw;cushion(g,0,h/2,0,.28,h,.29,0x273337);for(let y of [.35,.72]){let cone=round(g,0,h*y,.15,.084,.025,0x596568,24);cone.rotation.x=Math.PI/2;egg(g,0,h*y,.17,.078,.078,.035,ink)}}
speaker(-3.28,-2.98,1.29,0);speaker(.04,-2.98,1.29,0);speaker(-5.12,3,.94,2.3);speaker(.18,3,.94,-2.3);
cushion(tv,0,.57,.10,.95,.12,.19,ink);
function footage(t){ctx.fillStyle='#ed8fa0';ctx.fillRect(0,0,112,64);ctx.fillStyle='#ffe2a0';ctx.fillRect(75,7,13,13);ctx.fillStyle='#66557c';for(let i=0;i<16;i++){let h=5+i*7%15;ctx.fillRect((i*10-Math.floor(t*4)%10),33-h,8,h)}ctx.fillStyle='#518880';ctx.fillRect(0,32,112,32);ctx.fillStyle='#4b4c66';ctx.beginPath();ctx.moveTo(50,32);ctx.lineTo(62,32);ctx.lineTo(105,64);ctx.lineTo(7,64);ctx.fill();ctx.fillStyle='#ffdf93';for(let i=0;i<4;i++){let y=32+(i*8+t*14)%32;ctx.fillRect(55,y,2,3)}ctx.fillStyle='#da5972';ctx.fillRect(46+Math.sin(t)*3,52,22,6);ctx.fillStyle='#fff5d5';ctx.font='bold 11px monospace';ctx.fillText('GTA VI',3,12);texture.needsUpdate=true}
const places=Array.from({length:7},(_,i)=>(i-3)*.96);
const table=group(room,3.25,0,-.55);box(table,0,1,0,6.78,.18,1.65,wood);for(let x of [-3,0,3])for(let z of [-.62,.62])box(table,x,.49,z,.16,.98,.16,wood);
box(table,0,1.10,0,6.83,.05,1.69,cream);box(table,0,1.14,0,6.85,.035,.48,red);
for(let x of places)for(let z of [-.55,.55]){round(table,x,1.16,z,.28,.044,0xf6faf0);round(table,x,1.19,z,.19,.03,0xa43845);box(table,x+.31,1.17,z,.035,.04,.30,0x9ca7a4);round(table,x-.32,1.25,z*.78,.085,.20,0xce8257)}
round(table,0,1.18,0,.32,.06,pine);for(let i=0;i<3;i++){let x=(i-1)*.16;round(table,x,1.38,0,.05,.38,cream);box(table,x,1.61,0,.06,.10,.06,gold)}
function chair(x,z,yaw){const g=group(room,x,0,z);g.rotation.y=yaw;box(g,0,.56,0,.78,.13,.72,wood);box(g,0,.64,0,.74,.05,.66,red);for(let x of [-.30,.30])for(let z of [-.26,.26])box(g,x,.28,z,.085,.56,.085,wood);for(let x of [-.30,.30])box(g,x,.96,-.3,.085,.8,.085,wood);box(g,0,1.27,-.3,.69,.19,.1,wood)}
for(let offset of places){chair(3.25+offset,.78,Math.PI);chair(3.25+offset,-1.89,0)}
function human(sweater,hair,skin,long=false,santa=false,build='regular'){let g=group(room),hips=group(g),upper=group(hips);
let broad=build==='athletic',slim=build==='slender',width=broad?.69:slim?.43:.54;
egg(upper,0,.28,0,width*.83,.66,.37,sweater);egg(upper,0,.43,0,width,.42,.40,sweater);
egg(upper,0,.57,0,.26,.23,.25,cream);
if(broad){
  for(let s of [-1,1])box(upper,s*.067,.537,.143,.105,.119,.047,0xf5f2eb).rotation.z=s*.62;
  for(let i=0;i<4;i++)egg(upper,0,.40-i*.078,.195,.024,.024,.013,0x70685e)
}else if(!slim)for(let i=-2;i<3;i++)box(upper,i*.10,.29,.187,.055,.055,.025,cream).rotation.z=Math.PI/4;
let head=group(upper,0,.79,0);egg(head,0,0,0,.43,.50,.40,skin);egg(head,0,.142,-.035,.46,.29,.42,hair);egg(head,0,.06,-.134,.45,long?.65:.34,.23,hair);
const eyes=group(head,0,.025,0);
for(let s of [-1,1]){egg(eyes,s*.091,0,.18,.047,.054,.03,ink);egg(eyes,s*.091+.005,.010,.194,.012,.014,.008,cream);egg(head,s*.092,.083,.176,.087,.017,.024,hair).rotation.z=s*.11;if(long){egg(head,s*.181,-.034,-.03,.13,.47,.23,hair).rotation.z=s*.13;egg(head,s*.206,-.12,.06,.043,.053,.035,gold)}}
egg(head,0,-.022,.195,.068,.084,.067,skin);egg(head,0,-.09,.18,.085,.023,.024,0xb36a60);
if(santa){box(head,0,-.16,.205,.41,.19,.15,0xfff0d7);box(head,0,-.25,.23,.26,.12,.12,cream);box(head,0,.24,0,.55,.11,.47,cream);mesh(head,new T.ConeGeometry(.33,.48,5),red,0,.50,0);box(head,0,.75,0,.12,.12,.12,cream);box(upper,0,.08,0,.57,.11,.38,ink);box(upper,0,.08,.2,.11,.10,.03,gold)}
let fabric=broad?0x171719:slim?skin:ink;
let legs=[],arms=[];for(let s of [-1,1]){let hip=group(hips,s*(slim?.105:.135),0,0),knee=group(hip,0,-.31,0);egg(hip,0,-.15,0,slim?.18:.23,.40,.25,fabric);egg(knee,0,-.16,0,.18,.38,.20,fabric);egg(knee,0,-.31,.045,.21,.15,.33,broad?0x211f20:0x513b36);legs.push([hip,knee]);
let sh=group(upper,s*width*.48,.48,0),el=group(sh,0,-.23,0);egg(sh,0,-.07,0,broad?.25:.17,.28,broad?.26:.18,sweater);egg(sh,0,-.18,.012,broad?.21:.14,.21,broad?.22:.15,skin);egg(el,0,-.10,.01,broad?.18:.135,.26,.15,skin);egg(el,0,-.22,.025,.13,.14,.12,skin);arms.push([sh,el])}
let skirt;if(slim){skirt=group(hips,0,.13,0);const cloth=mesh(skirt,new T.CylinderGeometry(.17,.335,.54,32),0xfffbf4,0,-.26,0);cloth.scale.z=.78;
  const sash=round(skirt,0,-.012,0,.178,.044,0xe4cba3,36);sash.scale.z=.82}
return {g,hips,upper,head,legs,arms,skirt,eyes}}
function pose(a,seat,walk,t,mode){a.hips.position.y=.69+seat*.025+Math.abs(Math.sin(t*7))*.045*walk;
const phase=t+a.g.id*.31;
a.eyes.scale.y=.12+.88*Math.min(1,Math.abs((phase%4.7)-2.35)/.09);
a.upper.position.y=.012*Math.sin(phase*1.8);a.upper.rotation.z=.034*walk*Math.sin(t*7);
a.head.rotation.x=.025*Math.sin(phase*1.6)+(mode==='eat'?.065:0);
if(a.skirt){a.skirt.rotation.x=-1.24*seat-.08*walk*Math.sin(t*7);a.skirt.scale.y=1-.12*seat}
a.legs.forEach(([h,k],i)=>{let swing=Math.sin(t*7+i*Math.PI)*walk;h.rotation.x=-1.52*seat+.50*swing;k.rotation.x=1.52*seat+.38*Math.max(0,-swing)});
a.arms.forEach(([s,e],i)=>{let beat=Math.sin(t*3+i);s.rotation.x=mode==='eat'?-.48-.5*Math.max(0,beat):mode==='give'?-.98:mode==='play'?-.55+.05*beat:.42*Math.sin(t*7+i*Math.PI)*walk;e.rotation.x=mode==='eat'?-.9-.72*Math.max(0,beat):mode==='play'?-.93:-.30});
a.head.rotation.y=.095*Math.sin(t*1.4);a.upper.rotation.x=mode==='eat'?.045*Math.sin(t*3):0}
const pair=[human(0xfffdfa,0x513933,0xe1ad86,false,false,'athletic'),human(0xfffbf4,0x643a2a,0xecc09f,true,false,'slender')];
under(couch,0,0,5.25,1.65);under(table,0,0,7.36,2.48);under(tree,0,0,2.85,2.35);
const controllers=pair.map(a=>{let g=group(a.upper,0,.21,.34);box(g,0,0,0,.42,.09,.18,cream);box(g,0,.04,0,.18,.035,.1,ink);return g});
const family=[human(0x986582,0x1d1921,0xe5b08f,true),human(0x526986,0x19191c,0xce9879)];
family.forEach((a,i)=>a.g.position.set([2.29,4.21][i],0,-1.89));
const santa=human(red,cream,0xeab18c,false,true);
const freeSeats=places.filter(x=>Math.abs(x)!==.96).map(x=>3.25+x);
for(let i=0;i<8;i++){const couple=i>>1,young=couple<2,female=i%2===0;
  const a=human([0x529484,0xa9674d,0x89638e,0x51759a,0x87554f,0x625e89,0x947f45,0x486658][i],
    [0x56332c,0x493428,0x794731,0x31282b,0x82746b,0x676060,0x54403e,0x544e49][i],i%3?0xe0b291:0xc79578,female);
  const front=i%2===1,spot=freeSeats[couple];a.g.position.set(front&&spot===3.25?4.21:spot,0,front?.78:-1.89);a.g.rotation.y=front?Math.PI:0;
  if(young){a.head.scale.setScalar(.96);a.upper.scale.x=.94}else{egg(a.head,-.16,.11,0,.09,.13,.15,0xaaa19c)}
  family.push(a)}
const elder=human(0x7d6855,0xdedbd4,0xe2ba9a);elder.g.position.set(freeSeats[4],0,-1.89);elder.upper.rotation.z=.05;family.push(elder);
for(let s of [-1,1]){const lens=mesh(elder.head,new T.TorusGeometry(.057,.009,8,18),ink,s*.09,.027,.20)}
const kids=[human(0x568cb1,0x624730,0xe3b796),human(0xc1809c,0x6a483d,0xeac09f,true),human(0xba9354,0x372c28,0xdcae91,true)];
kids.forEach((a,i)=>a.g.scale.setScalar(.53+i*.036));
const crib=group(room,7.18,0,-1.84);for(let x of [-.30,.30])for(let z of [-.17,.17])box(crib,x,.31,z,.07,.62,.07,wood);
cushion(crib,0,.61,0,.88,.25,.60,cream);const baby=group(crib);egg(baby,.08,.78,0,.51,.22,.27,0x89b6c3);egg(baby,-.19,.82,.01,.23,.23,.23,0xe8be9d);egg(baby,-.25,.84,-.01,.18,.23,.23,0x93bdcb);
const colors=[red,0x599a94,0x835b87,gold];
const together=[2.29,3.25];
const stops=[...together.map(x=>[x,.78]),...family.map(a=>[a.g.position.x,a.g.position.z])].sort((a,b)=>b[1]-a[1]||(a[1]>0?a[0]-b[0]:b[0]-a[0]));
const deliveries=stops.map(([x,z])=>({x,z:z>0?.49:-1.57,y:1.04,sx:x,sz:z>0?1.52:-2.68}));
const frontCount=stops.filter(v=>v[1]>0).length;
// Santa rounds the far end of the table before visiting the back row.
deliveries.splice(frontCount,0,{x:7.18,z:-1.68,y:.65,sx:7.22,sz:-.72});
for(let i=0;i<3;i++)deliveries.push({x:1.22+i*1.52,z:2.8,y:.48,sx:1.22+i*1.52,sz:3.38});
const gifts=deliveries.map((_,i)=>gift(room,0,0,0,colors[i%4]));
const dog=group(room),fur=0xfff6dd;egg(dog,0,.31,0,.40,.39,.64,fur);egg(dog,0,.52,.27,.42,.40,.40,fur);for(let s of [-1,1]){egg(dog,s*.188,.46,.25,.15,.35,.23,0xecdfcd);egg(dog,s*.094,.55,.448,.054,.064,.03,ink);egg(dog,s*.07,.69,.26,.17,.10,.18,fur)}
egg(dog,0,.45,.46,.22,.15,.14,fur);egg(dog,0,.49,.53,.082,.065,.043,ink);egg(dog,0,.39,.19,.38,.09,.24,red);
let tail=group(dog,0,.43,-.25);egg(tail,0,.09,-.08,.16,.25,.18,fur);egg(tail,0,.20,-.02,.17,.16,.23,fur);
let paws=[];for(let s of [-1,1])for(let z of [-.18,.19])paws.push(egg(dog,s*.13,.13,z,.13,.26,.16,fur));
const clamp=(v)=>Math.max(0,Math.min(1,v)),mix=(a,b,k)=>a+(b-a)*k;
function ease(t,a,b){let v=clamp((t-a)/(b-a));return v*v*(3-2*v)}
function path(t,points){let p=points[0];for(let q of points.slice(1)){if(t<=q[0]){let k=ease(t,p[0],q[0]);return [mix(p[1],q[1],k),mix(p[2],q[2],k)]}p=q}return p.slice(1)}
const santaRoute=[[24,-.7,2.1]];
let visit=25;
deliveries.forEach((d,i)=>{
  if(i===deliveries.length-3){santaRoute.push([visit,-.8,-2.68],[visit+2,-.8,2.3]);visit+=3}
  santaRoute.push([visit,d.sx,d.sz],[visit+.72,d.sx,d.sz]);d.at=visit;visit+=1.65;
});
const departure=visit+2,arrival=departure+16,finale=arrival+44,end=finale+23;
const street=group(scene),car=group(street);
under(car,0,0,5.25,2.1);
const flakes=new Float32Array(126*3);
for(let i=0;i<126;i++){flakes[i*3]=((i*73)%127)/127*16-8;flakes[i*3+1]=(i*41%127)/127*5;flakes[i*3+2]=(i*29%127)/127*6-3}
const snowGeo=new T.BufferGeometry();snowGeo.setAttribute('position',new T.BufferAttribute(flakes.slice(),3));
street.add(new T.Points(snowGeo,new T.PointsMaterial({color:0xe9f3ff,size:.043,transparent:true,opacity:.77,depthWrite:false})));
box(street,0,-.17,0,17,.34,7.4,0xc3d3d9);box(street,0,.014,1.15,17,.04,3.8,0x394857);
for(let x=-8;x<=8;x+=1.5)box(street,x,.044,1.85,.78,.02,.055,cream);
for(let i=0;i<5;i++){let x=-6.7+i*3.35;box(street,x,1.04,-2.38,2.55,2.08,1.8,[0x485e72,0x687d78,0x91695d][i%3]);let roof=mesh(street,new T.ConeGeometry(2.15,1.15,4),0xd9e4e6,x,2.55,-2.38);roof.rotation.y=Math.PI/4;box(street,x,.65,-1.45,.52,1.3,.09,wood);for(let k of [-.8,.8])box(street,x+k,1.24,-1.44,.52,.70,.09,gold)}
const lacquer=0x101419,chrome=0xbbc5c8;
cushion(car,0,.58,0,4.72,.66,1.62,lacquer);cushion(car,1.51,.91,0,1.59,.18,1.54,lacquer);cushion(car,-1.80,.91,0,.96,.17,1.52,lacquer);
cushion(car,-.27,1.76,0,1.94,.13,1.39,lacquer);
const glazing=new T.MeshPhysicalMaterial({color:0x9caeb8,transparent:true,opacity:.22,side:T.DoubleSide,depthWrite:false});
for(let s of [-1,1]){
  let pillar=box(car,s>0?.96:-1.42,1.34,0,.075,.99,1.38,lacquer);pillar.material=glazing;pillar.rotation.z=s*.48;
  for(let z of [-.69,.69]){box(car,s>0?.96:-1.42,1.34,z,.065,.97,.055,chrome).rotation.z=s*.48;box(car,-.28,1.34,z,.07,.85,.055,lacquer)}
  box(car,-.17,.92,s*.78,3.6,.044,.032,chrome);for(let x of [-.86,.28])box(car,x,.78,s*.818,.17,.035,.02,chrome);
  egg(car,2.32,.81,s*.57,.12,.10,.46,0xfff0cc);egg(car,-2.33,.81,s*.53,.10,.09,.52,red)
}
for(let x of [-1.52,1.45])for(let z of [-.79,.79]){let wheel=round(car,x,.36,z,.36,.19,ink,32);wheel.rotation.x=Math.PI/2;egg(car,x,.36,z*1.13,.49,.49,.048,chrome);for(let i=0;i<5;i++)box(car,x,.36,z*1.17,.025,.41,.018,ink).rotation.z=i*Math.PI/5}
cushion(car,2.36,.56,0,.045,.36,.98,ink);for(let i=0;i<5;i++)box(car,2.39,.42+i*.067,0,.018,.016,.91,chrome);
for(let i=0;i<4;i++){const ring=mesh(car,new T.TorusGeometry(.051,.009,8,24),chrome,2.408,.65,(i-1.5)*.084);ring.rotation.y=Math.PI/2}
const second=parentsHouse({scene,group,box,cushion,mesh,round,egg,human,pose,gift,tree,tv,dog,tail,paws,pair,controllers,ease,mix,path});
let inCloseup=false;
function driveway(t){let u=t-departure;car.position.set(-4.3+10.2*ease(u,6,16),0,.55);
  const pos=snowGeo.attributes.position;for(let i=0;i<pos.count;i++)pos.setXYZ(i,flakes[3*i]+.13*Math.sin(u+i),(flakes[3*i+1]+5-(u*.56)%5)%5,flakes[3*i+2]);pos.needsUpdate=true;
  pair.forEach((a,i)=>{const entry=4+i*.5,seated=ease(u,entry,entry+1.1),side=i?1:-1;if(a.g.parent!==street)street.add(a.g);
    let [x,z]=path(u,[[0,-6.7+i*.43,-1.33],[2,-5.95,-.65],[entry,-4.43,.55+side*.88],[entry+1.1,-4.43,.55+side*.28]]);
    a.g.position.set(x+car.position.x+4.3,.03*seated,z);a.g.rotation.y=mix(1.05,Math.PI/2,seated);pose(a,seated,1-seated,u+i,'drive');controllers[i].visible=false})}
function animate(t){
  street.visible=t>=departure&&t<arrival;second.house.visible=t>=arrival;room.visible=t<departure;
  if(t>=finale){const f=ease(t,finale+1.4,finale+6.6);inCloseup=true;orbit.enabled=false;
    orbit.target.set(mix(0,-4.22,f),mix(1.15,1.04,f),mix(0,1.52,f));camera.position.set(mix(3.2,-4.12,f),mix(10.6,2.76,f),mix(17,11,f));camera.zoom=mix(1,Math.min(3.7,(camera.right-camera.left)/4.3),f);camera.updateProjectionMatrix();orbit.update()
  }else if(inCloseup){orbit.enabled=true;inCloseup=false;home()}
  if(second.house.visible){second.update(t-arrival,t-finale);return}
  if(street.visible){driveway(t);return}
  if(dog.parent!==room)room.add(dog);
  pair.forEach(a=>{if(a.g.parent!==room)room.add(a.g)});
  pair.forEach((a,i)=>{a.head.rotation.z=0;const x=stairX+(i?.78:-.78),dest=together[i],start=9+(1-i)*1.5,arr=19.3-i*.6;
    let aisle=dest+(i?.81:-.81);
    let lane=i?1.98:1.04;
    let route=[[start,x,2.77],[start+1.5,x,2.08],[start+2.7,x,lane],[arr-2.6,aisle,lane],[arr-1.4,aisle,.78],[arr,dest,.78]];
    let [px,pz]=path(t,route);let seat=1-ease(t,start,start+1)+ease(t,arr,arr+.8);
    a.g.position.set(px,0,pz);a.g.rotation.y=Math.PI-1.57*ease(t,start+2,start+3)+1.57*ease(t,arr-3,arr-2.4);
    pose(a,seat,ease(t,start+.65,start+1.3)*(1-ease(t,arr-.6,arr)),t+i,t<start?'play':t>arr+1?'eat':'walk');controllers[i].visible=t<start;
  });
  family.forEach((a,i)=>pose(a,1,0,t+i,'eat'));
  const steps=[[0,stairX,-.48],[1.8,stairX,1.04],[2.45,stairX,1.36],[3.1,stairX,1.74],[3.75,stairX,2.11],[4.5,stairX,2.62],[8.6,stairX,2.62],[9.3,stairX,2.11],[9.95,stairX,1.74],[10.6,stairX,1.36],[11.3,stairX,.91],[13,stairX+.96,.65],[15.2,.06,1.53],[16.4,1.25,1.56],[20,3.0,2.46]];
  const [dx,dz]=path(t,steps),rest=ease(t,4.3,4.8)*(1-ease(t,8,8.5)),after=ease(t,20,20.7);
  let height=[1.16,1.53,1.90,2.30].reduce((h,z,i)=>h+(.15+(i===3?.015:0))*ease(dz,z-.08,z+.08),0);
  dog.position.set(dx+after*.65*Math.sin((t-20)*1.5), (t<12?height:0)+.032*(1-rest)*Math.sin(t*9)**2,dz+after*.17*Math.sin((t-20)*3));
  dog.rotation.y=Math.PI*ease(t,7.9,8.6)-1.57*ease(t,11,13)+after*.89*Math.sin((t-20)*1.5);
  dog.rotation.x=-.14*Math.sin(t*9)*(1-rest);tail.rotation.z=.45*Math.sin(t*12);paws.forEach((p,i)=>p.rotation.x=.48*(1-rest)*Math.sin(t*10+[0,3,3,0][i]));
  kids.forEach((a,i)=>{let angle=t*1.4+i*2.094,stop=ease(t,24,27),cx=mix(3, dog.position.x,.35*after);
    a.g.position.set(mix(cx+1.35*Math.cos(angle),1.22+i*1.52,stop),0,mix(2.65+.54*Math.sin(angle),2.8,stop));
    a.g.rotation.y=mix(Math.atan2(-Math.cos(angle),-Math.sin(angle)),0,stop);pose(a,0,1-stop,t+i,'play')});
  baby.rotation.z=.035*Math.sin(t*1.4);
  santa.g.visible=t>=24;let [sx,sz]=path(t,santaRoute);santa.g.position.set(sx,0,sz);
  const next=deliveries.find(d=>t<=d.at+.72)||deliveries.at(-1);
  santa.g.rotation.y=Math.atan2(next.x-sx,next.z-sz);pose(santa,0,t>=next.at?0:1,t,'give');
  gifts.forEach((g,i)=>{const d=deliveries[i],f=ease(t,d.at,d.at+.65);g.visible=t>=d.at-.35;
    g.position.set(mix(sx,d.x,f),mix(.96,d.y,f)+.09*Math.sin(Math.PI*f),mix(sz,d.z,f));g.scale.setScalar(.60)});
  bulbs.forEach((b,i)=>b.scale.setScalar(.116+.037*Math.sin(t*2.6+i*.8)));footage(t);
}
const chapters=[[0,'Jeszcze jedna gra'],[9,'Miejsce dla każdego'],[departure,'Droga do rodziców'],[arrival,'Wigilia u rodziców'],[finale,'Razem']];
let time=0,playing=!matchMedia('(prefers-reduced-motion: reduce)').matches,last=performance.now(),chapter=-1;
const links=chapters.map(([start,title],i)=>{let b=document.createElement('button');b.dataset.numeral=['I','II','III','IV','V'][i];b.textContent=`${b.dataset.numeral} · ${title}`;b.onclick=()=>{time=start;playing=true;sync()};$('.chapters').append(b);return b});
function sync(){let i=chapters.findLastIndex(c=>time>=c[0]),[start,title]=chapters[i];
  if(i!==chapter){$('#card small').textContent=`Chapter ${i+1}`;$('#card span').textContent=title;links.forEach((b,j)=>b.setAttribute('aria-current',String(i===j)));chapter=i}
  const ending=$('#ending'),show=time>=finale+11;if(show===ending.hidden){ending.hidden=!show;document.querySelector('header').inert=show;if(show)ending.focus({preventScroll:true})}
  $('#card').style.opacity=1-ease(time,start+1.45,start+2.35)}
function toggle(){if(time>=end)time=0;playing=!playing;sync()}
$('#ending').onclick=()=>{time=0;playing=true;sync();links[0].focus()};
canvas.onkeydown=e=>{if(e.key===' '){e.preventDefault();toggle()}else if(e.key.startsWith('Arrow')){e.preventDefault();let s=new T.Spherical().setFromVector3(camera.position.clone().sub(orbit.target));s.theta+=({'ArrowLeft':-.15,'ArrowRight':.15}[e.key]||0);s.phi=T.MathUtils.clamp(s.phi+({'ArrowUp':-.12,'ArrowDown':.12}[e.key]||0),orbit.minPolarAngle,orbit.maxPolarAngle);camera.position.setFromSpherical(s).add(orbit.target);orbit.update()}};
function frame(now){if(playing){time=Math.min(end,time+Math.max(0,Math.min(.1,(now-last)/1000)));if(time===end)playing=false}last=now;sync();animate(time);wall.visible=camera.position.z>-2.4;renderer.render(scene,camera);requestAnimationFrame(frame)}requestAnimationFrame(frame);
