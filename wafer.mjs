// One person rests each round; the other six meet in three pairs.
const rotation=[0,1,2,3,4,5,6,null];
export const rounds=Array.from({length:7},()=>{
  const pairs=[0,1,2,3].map(i=>[rotation[i],rotation[7-i]]);
  rotation.splice(1,0,rotation.pop());
  return pairs;
});
export function station(round,id){
  const i=round.findIndex(p=>p.includes(id)),p=round[i],paired=p.every(v=>v!==null);
  return {x:.15+i*1.7,z:paired?(p[0]===id?1.32:2.06):1.69,yaw:p[0]===id?0:Math.PI};
}
