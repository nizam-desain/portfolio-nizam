import * as T from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { letters } from "./mark";

export function mount(canvas: HTMLCanvasElement, ready: (value:boolean)=>void, side:(value:"front"|"back")=>void) {
  if (!canvas.getContext("webgl2", { alpha:true, antialias:true, powerPreference:"low-power" })) return;
  const gl = new T.WebGLRenderer({ canvas, alpha:true, antialias:true, powerPreference:"low-power" });
  gl.toneMapping = T.ACESFilmicToneMapping;
  const scene = new T.Scene(), camera = new T.PerspectiveCamera(36,1,.1,40);
  camera.position.z = 8.1;
  const pm = new T.PMREMGenerator(gl), room = new RoomEnvironment();
  const env = pm.fromScene(room, .025);
  scene.environment = env.texture;
  pm.dispose(); room.dispose();
  const gold = new T.MeshStandardMaterial({color:0xffce83,metalness:.92,roughness:.21});
  const satin = new T.MeshStandardMaterial({color:0xcf9449,metalness:.84,roughness:.33});
  const blue = new T.MeshStandardMaterial({color:0x0a1934,metalness:.54,roughness:.29});
  const face = new T.MeshStandardMaterial({color:0x0c2144,metalness:.36,roughness:.42});
  const body = new T.Group(), dial = new T.Group();
  scene.add(body); body.add(dial); body.position.y=.16;
  function part(g:T.BufferGeometry,m:T.Material,z:number,group:T.Object3D= dial) {
    const mesh = new T.Mesh(g,m);
    mesh.position.z=z; group.add(mesh); return mesh;
  }
  function hoop(radius:number,width:number,z:number,material=gold,group=dial) {
    return part(new T.TorusGeometry(radius,width,12,160),material,z,group);
  }
  function plate(radius:number,depth:number,z:number,m:T.Material) {
    part(new T.CylinderGeometry(radius,radius,depth,160).rotateX(Math.PI/2),m,z);
  }
  plate(1.54,.3,0,blue);
  plate(1.47,.024,.152,face);
  const reverse:T.Mesh[]=[];
  for(const sign of [-1,1]) {
    hoop(1.51,.047,sign*.145);
    hoop(1.44,.009,sign*.165);
    hoop(1.32,.008,sign*.165,satin);
    hoop(1.54,.012,sign*.062);
    const ticks = Array.from({length:120},(_,i)=>{
      const h = i%10===0?.092:i%5===0?.062:.028;
      return new T.BoxGeometry(i%10===0?.019:.009,h,.012).translate(0,1.415-h/2,0).rotateZ(i*Math.PI/60);
    });
    part(mergeGeometries(ticks),gold,sign*.17);
    ticks.forEach(g=>g.dispose());
    for(const points of letters) {
      const outline = new T.Shape(points.map(([x,y])=>new T.Vector2(x,y)));
      const g = new T.ExtrudeGeometry(outline,{depth:.116,bevelSize:.012,bevelThickness:.016,bevelSegments:4});
      if(sign<0) g.rotateY(Math.PI);
      const letter=part(g,gold,sign*.182);
      if(sign<0)reverse.push(letter);
    }
    for(const y of [-.98,.98]) {
      const gem = part(new T.OctahedronGeometry(.09),gold,sign*.18);
      if(sign<0)reverse.push(gem);
      gem.position.y=y; gem.scale.x=.55;
    }
  }
  const orbit = new T.Group(); body.add(orbit);
  hoop(1.83,.032,0,gold,orbit);
  hoop(1.9,.011,0,satin,orbit);
  const outer = hoop(2.12,.016,0,gold,body);
  for(const x of [-1,1]){
    part(new T.SphereGeometry(.084,24,16),gold,0,orbit).position.x=x*1.83;
    part(new T.SphereGeometry(.06,24,16),gold,0,outer).position.y=x*2.12;
  }
  const key = new T.DirectionalLight(0xffedcf,2.4), rim = new T.DirectionalLight(0xbcdcff,3);
  rim.position.set(3,-2,-2);scene.add(key,rim);
  const root=document.documentElement, media=matchMedia("(prefers-reduced-motion: reduce)");
  let frame=0, visible=false, still=false, time=0, last=0;
  let yaw=-.34, pitch=.14, dx=0, dy=0, dragging=false, start=0, base=0;
  function render(now:number){
    frame=0;
    if(!visible || document.hidden) return;
    const elapsed=Math.min(.05,(now-last)/1000);
    last=now;
    if(!still) time+=elapsed;
    const t=still?0:time;
    const k=still?1:1-Math.exp(-elapsed*9);
    body.rotation.y+=(yaw+dx+.11*Math.sin(t*.65)-body.rotation.y)*k;
    body.rotation.x+=(pitch+dy+.045*Math.sin(t*.85)-body.rotation.x)*k;
    body.position.y=.16+.055*Math.sin(t*1.15);
    orbit.rotation.set(.39,.47,.48+t*.15);
    outer.rotation.set(-.6,.3,-.62-t*.11);
    key.position.set(-3+4*Math.sin(t*.8),4,5);
    gl.render(scene,camera);
    if(!still) request();
  }
  function request(){if(!frame && visible && !document.hidden) frame=requestAnimationFrame(render)}
  function resize(){
    const w=canvas.clientWidth,h=canvas.clientHeight;
    if(!w||!h) return;
    gl.setPixelRatio(Math.min(1.65,devicePixelRatio, 900/w));
    gl.setSize(w,h,false); camera.aspect=w/h; camera.updateProjectionMatrix(); request();
  }
  function settings(){
    still=root.classList.contains("rm")||media.matches;
    gl.toneMappingExposure=root.classList.contains("dark")?1.26:1.08;
    if(still) dx=dy=0;
    request();
  }
  const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting; request()});
  const sizes=new ResizeObserver(resize), theme=new MutationObserver(settings);
  observer.observe(canvas);sizes.observe(canvas);theme.observe(root,{attributes:true,attributeFilter:["class"]});
  const events=new AbortController(), opts={signal:events.signal};
  media.addEventListener("change",settings,opts);
  document.addEventListener("visibilitychange",request,opts);
  canvas.addEventListener("pointerdown",e=>{
    dragging=true; start=e.clientX; base=yaw; canvas.setPointerCapture(e.pointerId);
  },opts);
  canvas.addEventListener("pointermove",e=>{
    if(dragging){ yaw=base+6*(e.clientX-start)/canvas.clientWidth;dx=dy=0; }
    else if(!still && e.pointerType==="mouse"){
      dx=(e.offsetX/canvas.clientWidth-.5)*.6;
      dy=(e.offsetY/canvas.clientHeight-.5)*.4;
    }
    request();
  },opts);
  canvas.addEventListener("lostpointercapture",()=>{dragging=false},opts);
  canvas.addEventListener("pointerleave",()=>{dx=dy=0; request()},opts);
  canvas.addEventListener("keydown",e=>{
    if(e.key==="Home"){yaw=-.34;pitch=.14}
    else if(e.key==="ArrowLeft"||e.key==="ArrowRight") yaw+=e.key==="ArrowLeft"?-.32:.32;
    else if(e.key==="ArrowUp"||e.key==="ArrowDown") pitch+=e.key==="ArrowUp"?-.2:.2;
    else return;
    e.preventDefault();request();
  },opts);
  canvas.addEventListener("webglcontextlost",()=>ready(false),opts);
  canvas.addEventListener("webglcontextrestored",()=>{ready(true);request()},opts);
  let lastSide="", closed=false;
  const portrait=new T.MeshBasicMaterial({toneMapped:false});
  const texture=new T.TextureLoader().load("/images/portrait-hero.jpg",map=>{
    if(closed){map.dispose();return}
    map.colorSpace=T.SRGBColorSpace;
    map.repeat.set(.86,.688);
    map.offset.set(.002,.25);
    map.anisotropy=Math.min(4,gl.capabilities.getMaxAnisotropy());
    portrait.map=map;
    reverse.forEach(mesh=>mesh.visible=false);
    part(new T.CircleGeometry(1.306,144).rotateY(Math.PI),portrait,-.173);
    function sync(){
      const value=Math.cos(yaw)>=0?"front":"back";
      if(value!==lastSide){lastSide=value;side(value)}
    }
    sync();
    canvas.addEventListener("nz-flip",()=>{
      const back=Math.cos(yaw)>=0;
      const goal=back?Math.PI-.10:-.34;
      yaw=goal+2*Math.PI*Math.round((yaw-goal)/(2*Math.PI));
      pitch=back?.045:.14;dx=dy=0;sync();request();
    },opts);
    canvas.addEventListener("pointermove",sync,opts);
    canvas.addEventListener("keydown",sync,opts);
    request();
  });
  resize();settings();ready(true);
  return ()=>{
    closed=true;texture.dispose();portrait.dispose();
    cancelAnimationFrame(frame);events.abort();observer.disconnect();sizes.disconnect();theme.disconnect();
    scene.traverse(o=>{if(o instanceof T.Mesh)o.geometry.dispose()});
    [gold,satin,blue,face].forEach(m=>m.dispose());env.dispose();gl.dispose();
  };
}
