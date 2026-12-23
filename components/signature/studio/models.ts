import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

// Build a small scale model, then batch the solids by finish.
export function model(id:number) {
  const colors=[0x183656,0xf1c073,0xf6ead2,0x488a98,0xb9dfed,0x386b56,0xe16646,0x102039,0xffdf90,0x83ae79];
  const [ink,gold,ivory,sea,glass,leaf,red,night,lit,grass]=colors;
  const parts=new Map<number,T.BufferGeometry[]>();
  function add(g:T.BufferGeometry,c:number,x:number,y:number,z:number){
    if(!parts.has(c))parts.set(c,[]);
    const geo=g.index?g.toNonIndexed():g;
    if(geo!==g)g.dispose();
    parts.get(c)!.push(geo.translate(x,y,z));
  }
  function box(c:number,x:number,y:number,z:number,w:number,h:number,d:number,r=0,angle=0){
    add((r?new RoundedBoxGeometry(w,h,d,2,r):new T.BoxGeometry(w,h,d)).rotateZ(angle),c,x,y,z);
  }
  function disc(c:number,x:number,y:number,z:number,r:number,h:number,b=r){
    add(new T.CylinderGeometry(r,b,h,64),c,x,y,z);
  }
  function orb(c:number,x:number,y:number,z:number,r:number,s=1){
    add(new T.SphereGeometry(r,20,14).scale(1,s,1),c,x,y,z);
  }
  function wire(a:number[],b:number[],r=.025,c=gold){
    const u=new T.Vector3(...a), v=new T.Vector3(...b), mid=u.clone().lerp(v,.5);
    const q=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),v.clone().sub(u).normalize());
    add(new T.CylinderGeometry(r,r,u.distanceTo(v),10).applyQuaternion(q),c,mid.x,mid.y,mid.z);
  }
  function tree(x:number,z:number,s=1){
    disc(gold,x,.23*s,z,.032*s,.46*s);
    orb(leaf,x,.59*s,z,.21*s,1.55);
    orb(grass,x+.06*s,.73*s,z,.16*s,1.25);
  }
  function building(x:number,z:number,w:number,d:number,floors:number,c=ink){
    const h=floors*.33;
    box(c,x,h/2,z,w,h,d,.035);
    for(let j=0;j<floors;j++){
      box(ivory,x,.32+j*.33,z,w+.055,.045,d+.055);
      for(let i=0;i<4;i++){
        const window=(i+2*j)%5===0?lit:glass;
        box(window,x+w*(i-1.5)*.23,.16+j*.33,z+d/2,w*.16,.17,.018);
        box(window,x+w/2,.16+j*.33,z+d*(i-1.5)*.23,.018,.17,d*.16);
      }
    }
    box(gold,x,h+.045,z,w+.08,.055,d+.08);
    box(c,x,h+.12,z,w*.55,.12,d*.56,.02);
  }
  function parcel(x:number,y:number,z:number,s:number){
    box(0xd39255,x,y,z,s,s,s,.045);
    box(ivory,x,y,z,s*.2,s+.01,s+.01);
    box(night,x+s*.24,y+.12*s,z+s*.51,s*.22,s*.11,.014);
  }
  const city=id>=8;
  const radius=city?2.45:1.83;
  disc(night,0,-.19,0,radius-.08,.25,radius-.18);
  disc(gold,0,-.105,0,radius,.06);
  disc(city?(id===8?sea:ivory):ink,0,-.045,0,radius-.02,.09);
  add(new T.TorusGeometry(radius-.14,.014,8,96).rotateX(Math.PI/2),gold,0,.01,0);
  if(id===8){
    // Surabaya waterfront and cable-stayed bridge.
    disc(grass,0,.035,-1.03,1.23,.08);
    [-1,-.51,.02,.56,1.02].forEach((x,i)=>building(x,-1.05,.39,.48,[2,4,6,3,2][i],i%2?sea:ink));
    disc(ivory,-1.65,.81,-.28,.055,1.62,.19);
    disc(gold,-1.65,1.69,-.28,.01,.19,.064);
    box(ink,0,.38,.69,4.38,.13,.54);
    for(const z of [.41,.97]){
      box(gold,0,.464,z,4.38,.05,.04);
      for(const x of [-.94,.94]){
        box(ivory,x,.9,z,.11,1.8,.12);
        for(const dir of [-1,1])for(let i=1;i<=4;i++)wire([x,1.32+i*.1,z],[x+dir*i*.23,.49,z],.012);
      }
    }
    for(let j=0;j<9;j++)box(glass,(j%3-1)*.79+(j%2)*.12,.018,1.28+Math.floor(j/3)*.22,.29,.012,.031);
    for(const x of [-1.45,.32,1.42])box(x>0?red:ivory,x,.54,.68,.31,.15,.17,.04);
  }else if(id===9){
    disc(grass,0,.03,0,2.19,.06);
    building(-1.23,-.48,.91,.84,3,sea);building(1.23,-.48,.91,.84,3,sea);
    building(0,-.34,1.52,1,4);
    box(ivory,0,.075,1.08,.8,.055,1.75);
    for(let i=0;i<6;i++)disc(ivory,(i-2.5)*.29,.65,.39,.068,1.25);
    box(gold,0,1.31,.37,1.81,.1,.52);
    for(const x of [-1,1]){tree(x*.96,1.24,.83);tree(x*1.64,.7,1.12)}
    for(let j=0;j<3;j++)box(ivory,0,.12+j*.075,.73-j*.1,1.64,.075,.32);
    disc(ink,0,1.68,-.24,.34,.29);
    add(new T.BoxGeometry(.9,.09,.9).rotateY(.65),night,0,1.85,-.24);
    wire([.57,1.86,-.16],[.57,1.51,-.16],.026);orb(gold,.57,1.48,-.16,.06);
  }else if(id===10){
    building(-.78,-.47,1.14,1.15,6);building(.72,-.61,1.31,1,4,sea);
    box(ink,.06,.35,.35,2.96,.68,.62,.04);
    for(let i=0;i<12;i++)box(i%3===0?lit:glass,(i-5.5)*.235,.34,.67,.19,.49,.03);
    box(red,0,.72,.45,3.13,.1,.72);
    for(const x of [-1.77,1.66])tree(x,.24,1.23);
    box(night,0,.025,1.24,3.33,.05,.7,.02);
    for(let i=-3;i<=3;i++)box(ivory,i*.43,.055,1.41,.22,.012,.035);
    box(red,-.35,.23,1.13,.94,.26,.41,.09);box(ink,-.38,.41,1.13,.55,.24,.36,.09);
    for(const x of [-.65,-.05])for(const z of [.92,1.34]){
      wire([x,.18,z-.04],[x,.18,z+.04],.129,night);
      wire([x,.18,z-.05],[x,.18,z+.05],.065,gold);
    }
  }else if(id===11){
    for(let i=0;i<6;i++)box(i%2?ink:sea,-1.35+i*.5,.14*(i+1),.31,.49,.28*(i+1),1.15,.028);
    building(-.38,-1.05,.68,.66,4,sea);building(.47,-1,.65,.7,6);
    const a=[1.15,2.28,.35];
    for(const y of [1.85,2.7])box(gold,1.15,y,.35,.81,.091,.13,.02);
    wire([.78,1.85,.35],[1.52,2.7,.35],.075);
    add(new T.TorusGeometry(.67,.022,10,72),gold,...a as [number,number,number]);
    tree(-1.65,-.5);tree(1.74,-.23,.9);
  }else if(id===0){
    disc(ivory,0,.58,0,1.15,1.04,.5);disc(gold,0,.14,0,.56,.23);
    disc(red,0,1.11,0,1.1,.035);
    add(new T.TorusGeometry(1.13,.048,12,72).rotateX(Math.PI/2),gold,0,1.11,0);
    for(let i=0;i<23;i++){
      const r=.18+.77*Math.sqrt(i/23),a=i*2.4;
      orb([grass,leaf,red,ivory,gold][i%5],Math.cos(a)*r,1.18+.18*(1-r),Math.sin(a)*r,.21,.71);
    }
    for(const x of [.13,.39])wire([x,1.19,-.32],[x+.66,2.42,-.52],.039);
  }else if(id===1){
    for(const x of [-.94,0,.94]){
      const y=x===0?1.67:.77;
      box(ivory,x,y,0,.76,.84,.17,.075);
      for(const h of [.21,.08])box(sea,x,y+h,.1,.45,.044,.018);
      orb(x<0?red:leaf,x,y-.16,.11,.14);
      if(x)wire([0,1.55,-.11],[x,.79,-.11],.055);
    }
    disc(gold,0,.68,-.11,.05,1.36);
  }else if(id===2){
    for(let i=0;i<3;i++){
      box(i===1?gold:ivory,0,.36+i*.4,0,1.92,.19,1.3,.07);
      for(let j=0;j<3;j++)box(ink,-.23,1.265,(j-1)*.27,1-j*.13,.03,.055);
    }
    add(new T.TorusGeometry(.49,.082,16,64).rotateY(.2),gold,.33,1.92,.16);
    wire([.67,1.59,.16],[1.28,.92,.16],.095,night);
  }else if(id===3){
    for(let i=0;i<6;i++)box(i%2?ivory:gold,-.6,.09+i*.13,.27,1.11,.118,1.48,.025);
    box(night,.52,1,-.36,1.54,1.89,.19,.07);
    box(glass,.52,1,-.25,1.35,1.66,.022);
    for(let i=0;i<5;i++)box(i?ink:sea,.48,1.57-i*.21,-.216,.89,.065,.022);
    wire([.16,.42,-.2],[.44,.27,-.2],.047,leaf);wire([.44,.27,-.2],[.89,.62,-.2],.047,leaf);
  }else if(id===4){
    box(ivory,-.36,.98,0,1.71,1.17,1.05,.09);box(red,.91,.76,0,.83,.99,1,.09);
    box(glass,.94,.99,0,.83,.36,1.01,.04);
    for(const x of [-.83,.86])for(const z of [-.54,.54]){
      wire([x,.36,z-.11],[x,.36,z+.11],.34,night);wire([x,.36,z-.12],[x,.36,z+.12],.18,gold);
    }
    parcel(-.66,1.87,0,.58);parcel(.02,1.82,0,.5);
  }else if(id===5){
    for(let i=0;i<13;i++){
      const a=Math.PI*i/12;
      orb(i<4?grass:i<9?gold:red,1.22*Math.cos(a),.55+1.22*Math.sin(a),0,.109);
    }
    box(ivory,0,.3,0,2.78,.43,.72,.1);
    wire([0,.59,0],[.61,1.27,0],.067);orb(gold,0,.59,0,.2);
  }else if(id===6){
    disc(gold,0,.61,0,.43,1.22);
    for(let i=0;i<6;i++){
      const a=i*Math.PI/3,x=Math.cos(a)*1.24,z=Math.sin(a)*1.24;
      wire([0,.61,0],[x,.61,z],.052);box(i%2?sea:ivory,x,.61,z,.56,.85,.56,.08);
    }
  }else{
    for(let i=0;i<3;i++)parcel(-.61+i%2*.77,.4+Math.floor(i/2)*.77,0,.76);
    box(night,.87,1,.3,.87,1.79,.16,.077);box(glass,.87,1,.39,.74,1.52,.02);
    for(let i=0;i<9;i++)box(ink,.62+i*.062,1.12,.41,i%2?.02:.04,.4,.014);
    box(red,.87,1.1,.43,.72,.034,.02);
  }
  const scene=new T.Scene();
  parts.forEach((geos,color)=>{
    const material=new T.MeshStandardMaterial({color,metalness:color===gold?.79:.16,roughness:color===gold?.25:.39});
    const mesh=new T.Mesh(mergeGeometries(geos),material);
    mesh.castShadow=mesh.receiveShadow=true;
    scene.add(mesh);geos.forEach(g=>g.dispose());
  });
  const key=new T.DirectionalLight(0xffedd1,2.45);
  key.position.set(-4,7,3);key.castShadow=true;
  Object.assign(key.shadow.camera,{left:-3,right:3,top:3,bottom:-3,near:.3,far:17});
  key.shadow.camera.updateProjectionMatrix();key.shadow.normalBias=.016;
  key.shadow.mapSize.set(1024,1024);
  const rim=new T.DirectionalLight(0xc9e4ff,1.9);rim.position.set(4,2,-4);
  scene.add(key,rim,new T.HemisphereLight(0xfffbef,0xa6caff,1.05));
  return {scene,key,lit};
}
