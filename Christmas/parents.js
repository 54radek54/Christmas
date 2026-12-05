import * as T from 'three';
import {rounds,station} from './wafer.mjs';

export function parentsHouse({scene,group,box,cushion,mesh,round,egg,human,pose,gift,tree,tv,dog,tail,paws,pair,controllers,ease,mix,path}){
  const house=group(scene), cream=0xffead1, walnut=0x6a4637, brass=0xcda56d;
  box(house,0,-.16,0,16.3,.32,7.6,walnut);
  for(let i=0;i<19;i++)box(house,0,-.005,-3.6+i*.4,16,.035,.39,[0xb88b68,0xbe9472,0xb5896c][i%3]);
  function arch(x,z,rot,w){
    const g=group(house,x,0,z);g.rotation.y=rot;
    function panel(r,base,top,color,depth){
      const s=new T.Shape();s.moveTo(-r,base);s.lineTo(r,base);s.lineTo(r,top);s.absarc(0,top,r,0,Math.PI,false);s.closePath();
      mesh(g,new T.ExtrudeGeometry(s,{depth:.045,bevelEnabled:false,curveSegments:26}),color,0,0,depth)}
    panel(w,.48,2.1,cream,0);panel(w-.075,.57,2.1,0x405771,.055);
    box(g,0,1.75,.12,.046,2.35,.04,cream);box(g,0,2.1,.12,2*w,.05,.04,cream);box(g,0,.49,.13,w*2+.14,.12,.22,walnut)
  }
  box(house,0,1.85,-3.78,16,3.7,.12,0x9f8773);
  for(let i=0;i<6;i++)arch(-6.65+i*2.65,-3.67,0,1.10);
  for(let side of [-1,1]){
    box(house,side*8.05,1.85,0,.14,3.7,7.56,0x9f8773);
    box(house,side*7.95,.15,0,.11,.24,7.55,walnut);
    for(let z of [-2.4,.15,2.65])arch(side*7.95,z,-side*Math.PI/2,.99)
  }
  function copy(obj,x,y,z,k){let g=obj.clone(true);house.add(g);g.position.set(x,y,z);g.scale.setScalar(k);return g}
  copy(tree,-.42,0,-2.36,.98);const television=copy(tv,-5.15,0,-2.91,1.45);television.rotation.y=0;
  const table=group(house,4.35,0,-1.92);
  cushion(table,0,1.0,0,4.6,.18,1.55,walnut);box(table,0,1.11,0,4.64,.045,1.59,cream);box(table,0,1.145,0,4.66,.018,.34,0x963c49);
  for(let x of [-1.97,1.97])for(let z of [-.57,.57])box(table,x,.49,z,.13,.98,.13,walnut);
  const seats=[[3.0,-.64],[4.0,-.64],[2.86,-3.04],[4.15,-3.04],[5.49,-3.04],[5.39,-.64],[7.26,-1.92]];
  [...seats,[6.34,-3.04]].forEach(([x,z],i)=>{let front=z> -1,side=i===6,chair=group(house,x,0,z);chair.rotation.y=side?-Math.PI/2:front?Math.PI:0;
    cushion(chair,0,.57,0,.69,.14,.64,walnut);for(let dx of [-.25,.25])for(let dz of [-.24,.24])box(chair,dx,.27,dz,.085,.54,.085,walnut);box(chair,0,.89,-.27,.64,.61,.09,walnut);
    const px=side?6.39:x,pz=side?z:front?-1.40:-2.42;
    round(house,px,1.17,pz,.22,.05,cream);
    if(i<7)round(house,px,1.202,pz,.155,.018,0xa43f46);
    else box(house,px,1.21,pz,.14,.025,.23,0xbca999).rotation.y=.3;
    if(side)cushion(chair,0,.72,0,.45,.16,.44,0xb98d73)});
  for(let x of [-.75,0,.75]){round(table,x,1.30,0,.05,.33,cream);egg(table,x,1.52,0,.065,.13,.065,brass)}
  function lounge(x,z,w,yaw){const g=group(house,x,0,z);g.rotation.y=yaw;cushion(g,0,.33,0,w,.45,1.08,0x704d40);
    cushion(g,0,.54,.03,w-.22,.19,.91,0x94684f);cushion(g,0,.84,-.43,w,.74,.24,0x805740);
    for(let s of [-1,1])cushion(g,s*(w/2-.09),.65,.01,.19,.40,1.12,0x835b47)}
  lounge(-4.22,1.48,2.73,0);lounge(-6.47,2.02,1.12,.64);lounge(-2.01,2.01,1.12,-.64);
  const hosts=[human(0x894958,0x57443f,0xe6bda1,true),human(0x51616d,0x746664,0xd3a888),
    human(0x4c8380,0x643e34,0xe3b193,true),human(0x686088,0x49392f,0xd9ac8a),human(0xd686a0,0x6d493b,0xf0c6a9,true)];
  hosts.forEach(a=>house.add(a.g));hosts[4].g.scale.setScalar(.52);
  const nik=human(0xb43e4e,cream,0xeab18c,false,true);house.add(nik.g);
  const parcels=seats.map((_,i)=>gift(house,0,0,0,[0x417c78,0xb44652,0xa98552][i%3]));
  const lineup=[-2.95,-1.55,-.15,1.25,2.65],cast=[...pair,...hosts];
  const waferHalves=Array.from({length:4},()=>Array.from({length:2},()=>cushion(house,0,0,0,.13,.025,.17,0xfffae7)));
  const giftOrder=[6,5,1,0,2,3,4],sleighRoute=[[25,7.45,2.8]];
  giftOrder.forEach((seat,i)=>{const [x,z]=seats[seat],at=27+i*1.5;
    if(i===4)sleighRoute.push([at-.52,1.69,-1.14],[at-.15,1.69,-3.2]);
    const approach=seat===6?-.95:z> -1?.13:-3.53;sleighRoute.push([at,x,approach],[at+.52,x,approach])});
  const waferStart=3.7;
  function update(u,v){ // v is negative before the finale.
    const h=ease(u,17.4,22),route=[-2.95,.27];
    hosts.forEach((a,i)=>{let [x,z]=seats[i+2],child=i===4,play=child?ease(u,37.5,40):0;
      const near=z> -1,edge=near?.02:-3.22;
      const last=station(rounds[6],i+2);
      const p=path(u,[[17.4,last.x,last.z],[19,child?7.20:near?x:1.55,child?.38:near?.10:-1.05],[20.6,child?7.55:near?x:1.55,child?-.96:edge],[21.5,child?7.55:x,child?z:edge],[22,x,z]]);
      const exit=child?path(u,[[37.5,x,z],[38.3,7.23,-.76],[39,7.10,.4],[40.5,4.0,1.5]]):p;
      const chase=ease(u,40.5,42);a.g.position.set(child&&u>=37.5?mix(exit[0],2.65+Math.sin(u*1.55),chase):p[0],child?.49*h*(1-play):0,child&&u>=37.5?mix(exit[1],1.29+.55*Math.cos(u*1.55),chase):p[1]);
      a.g.rotation.y=mix(last.yaw,child?-Math.PI/2:near?Math.PI:0,h)*(1-play)-play*Math.sin(u*1.55);
      pose(a,ease(u,21.5,22)*(1-play),4*h*(1-h)+play,u+i,u<17?'give':'eat')
    });
    pair.forEach((a,i)=>{if(a.g.parent!==house)house.add(a.g);controllers[i].visible=false;
      const [x,z]=seats[i],rest=ease(v,4,5.2);
      let p=path(u,[[0,-6.8+i*.8,.30],[3,route[0]+(i-.5)*.72,.27]]);
      if(u>=3)p=[route[0]+(i-.5)*.72,.27];
      const last=station(rounds[6],i);if(u>=17.4)p=[mix(last.x,x,h),mix(last.z,z,h)];
      if(v>=0)p=path(v,[[0,x,z],[.9,x,.16],[2,x,.79+i*.42],[3.9,-4.22+(i-.5)*1.12,1.98],[5.2,-4.22+(i-.5)*1.12,1.53]]);
      let sitting=v<0?ease(u,21,22):1-ease(v,0,.85)+rest;
      a.g.position.set(p[0],0,p[1]);a.g.rotation.y=v<0?Math.PI:Math.PI*(1-ease(v,0,4.2));
      pose(a,sitting,v<0?(u<3?1:4*h*(1-h)):1-sitting,u+i,v<0?(u<17?'give':'eat'):'rest');if(v>=0)a.head.rotation.z=(i?1:-1)*.08*rest
    });
    const raw=(u-waferStart)/1.95,r=Math.min(6,Math.max(0,Math.floor(raw))),f=raw-r,exchange=u<17.4;
    if(exchange)cast.forEach((a,id)=>{
      const prev=r?station(rounds[r-1],id):{x:id<2?mix(-6.8+id*.8,-3.31+id*.72,ease(u,0,3)):lineup[id-2],z:id<2?.27:-.59,yaw:id<2?Math.PI:0};
      const cur=station(rounds[r],id),k=ease(f,0,.46);a.g.position.set(mix(prev.x,cur.x,k),0,mix(prev.z,cur.z,k));
      a.g.rotation.y=mix(prev.yaw,cur.yaw,k);pose(a,0,(1-k)*(r||u>waferStart?1:id<2?1:0),u+id,k>.9?'give':'walk')
    });
    rounds[r].forEach((duo,j)=>waferHalves[j].forEach((w,i)=>{w.visible=exchange&&duo.every(id=>id!==null)&&f>.46&&f<.98;if(w.visible){
      const split=ease(f,.67,.95),child=duo.includes(6);
      w.position.set(.15+j*1.7+(i-.5)*.13,child?.67:1.03,1.69+(i-.5)*.32*split);
      if(child)cast[duo.find(id=>id!==6)].upper.rotation.x=.32
    }}));
    if(dog.parent!==house)house.add(dog);let chase=ease(u,37.5,40);
    dog.position.set(mix(-2.5+.18*Math.sin(u),2.65+.78*Math.sin(u*1.55+.82),chase),.035*Math.sin(u*10)**2,mix(.8,1.3+.64*Math.cos(u*1.55+.82),chase));dog.rotation.set(0,Math.PI/2+chase*u*1.55,0);tail.rotation.z=.38*Math.sin(u*10);paws.forEach((p,i)=>p.rotation.x=chase*.4*Math.sin(u*9+i));
    if(v>=0){
      const startAngle=(u-v)*1.55+.82;
      const [x,z]=path(v,[[0,2.65+.78*Math.sin(startAngle),1.3+.64*Math.cos(startAngle)],[2.5,-.7,3.10],[4.6,-4.22,2.82]]);
      const jump=Math.max(0,Math.min(1,(v-5.45)/.72)),arc=4*jump*(1-jump),sit=ease(v,6.45,7.2);
      dog.position.set(x,.635*jump+.56*arc+.085*sit+.03*(1-ease(v,4.2,4.6))*Math.sin(v*11)**2,mix(z,1.65,jump));
      dog.rotation.set(-.31*arc-.47*sit,-Math.PI/2-Math.PI/2*ease(v,4,4.8)+Math.PI*ease(v,6.16,6.95),0);
      paws.forEach((p,i)=>{const hind=i%2===0;p.rotation.x=.50*(1-ease(v,4.2,4.8))*Math.sin(v*11+i*2)+.55*arc+(hind?1.12:.45)*sit});
      tail.rotation.z=(.48-.26*sit)*Math.sin(v*10);
    }
    nik.g.visible=u>=25;let [sx,sz]=path(u,sleighRoute);nik.g.position.set(sx,0,sz);nik.g.rotation.y=sz< -2?0:Math.PI;pose(nik,0,.5,u,'give');
    giftOrder.forEach((idx,i)=>{let at=27+i*1.5,k=ease(u,at,at+.55),g=parcels[idx],[x,z]=seats[idx];g.visible=u>=at-.25;g.scale.setScalar(.60);g.position.set(mix(sx,idx===6?6.42:x,k),mix(1.02,1.16,k),mix(sz,idx===6?-1.92:z> -1?-1.23:-2.49,k))});
  }
  return {house,update}
}
