import * as T from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { model } from "./models";

// One offscreen renderer serves every diorama. Only changed, visible views repaint.
function studio(){
  const surface=document.createElement("canvas");
  if(!surface.getContext("webgl2",{alpha:true,antialias:true}))throw Error("WebGL unavailable");
  const gl=new T.WebGLRenderer({canvas:surface,alpha:true,antialias:true});
  gl.shadowMap.enabled=true;
  gl.shadowMap.autoUpdate=false;
  gl.shadowMap.type=T.PCFSoftShadowMap;
  gl.toneMapping=T.ACESFilmicToneMapping;
  const pm=new T.PMREMGenerator(gl),room=new RoomEnvironment();
  const env=pm.fromScene(room,.03);
  pm.dispose();room.dispose();
  const camera=new T.PerspectiveCamera(35,1,.1,40);
  let count=0, release:ReturnType<typeof setTimeout>|undefined;
  function attach(canvas:HTMLCanvasElement,id:number){
    const context=canvas.getContext("2d")!;
    const {scene,key,lit}=model(id);
    scene.environment=env.texture;
    clearTimeout(release);count++;
    const city=id>=8;
    let angle=0,drag=false,start=0,before=0,frame=0,visible=false,first=true;
    const events=new AbortController(), opts={signal:events.signal};
    const root=document.documentElement,media=matchMedia("(prefers-reduced-motion: reduce)");
    function paint(){
      frame=0;
      const rect=canvas.getBoundingClientRect();
      if(!visible||!rect.width||!rect.height||surface.getContext("webgl2")?.isContextLost())return;
      const dark=root.classList.contains("dark");
      const still=media.matches||root.classList.contains("rm");
      const progress=still?0:T.MathUtils.clamp((rect.top+rect.height/2-innerHeight/2)/innerHeight,-.6,.6);
      const yaw=angle+(city?.51:.39)+progress*(city?1.03:.36);
      const tilt=(city?.44:.34)+progress*.19;
      const distance=(city?8.55:7.15)*(1+progress*.085);
      const target=city?.78:.87;
      camera.aspect=rect.width/rect.height;
      camera.position.set(Math.sin(yaw)*distance,target+Math.tan(tilt)*distance,Math.cos(yaw)*distance);
      camera.lookAt(0,target,0);camera.updateProjectionMatrix();
      const on=canvas.closest(".lamp-on,.lit")!==null;
      key.intensity=dark?1.05:2.55;key.color.setHex(dark?0x91baff:0xffedd1);
      scene.environmentIntensity=dark?.48:.88;
      scene.children.forEach(o=>{
        if(o instanceof T.Mesh && o.material.color.getHex()===lit){
          o.material.emissive.setHex(0xffb943);o.material.emissiveIntensity=on?3:dark?1:.04;
        }
      });
      gl.toneMappingExposure=dark?.92:1.06;
      const dpr=Math.min(devicePixelRatio,1.7,840/rect.width);
      const w=Math.round(rect.width*dpr),h=Math.round(rect.height*dpr);
      if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
      if(surface.width!==w||surface.height!==h)gl.setSize(w,h,false);
      gl.shadowMap.needsUpdate=first;
      gl.render(scene,camera);first=false;
      context.clearRect(0,0,w,h);context.drawImage(surface,0,0);
      canvas.parentElement!.classList.add("rendered");canvas.tabIndex=0;
    }
    function schedule(){if(visible&&!frame) frame=requestAnimationFrame(paint)}
    function scroll(){if(!media.matches&&!root.classList.contains("rm"))schedule()}
    const io=new IntersectionObserver(([e])=>{visible=e.isIntersecting;schedule()});
    io.observe(canvas);
    const ro=new ResizeObserver(schedule);ro.observe(canvas);
    const mo=new MutationObserver(schedule);
    mo.observe(root,{attributes:true,attributeFilter:["class"]});
    const stop=canvas.closest(".jw-dio");
    if(stop)mo.observe(stop,{attributes:true,attributeFilter:["class"]});
    window.addEventListener("scroll",scroll,{...opts,passive:true});
    media.addEventListener("change",schedule,opts);
    canvas.addEventListener("pointerdown",e=>{
      start=e.clientX;before=angle;drag=true;canvas.setPointerCapture(e.pointerId);
    },opts);
    canvas.addEventListener("lostpointercapture",()=>{drag=false},opts);
    canvas.addEventListener("pointermove",e=>{
      if(drag){angle=before-(e.clientX-start)*6/canvas.clientWidth;schedule()}
    },opts);
    canvas.addEventListener("keydown",e=>{
      if(e.key==="Home")angle=0;
      else if(e.key==="ArrowLeft"||e.key==="ArrowRight")angle+=e.key==="ArrowRight"?.34:-.34;
      else return;
      e.preventDefault();schedule();
    },opts);
    surface.addEventListener("webglcontextlost",()=>{canvas.parentElement?.classList.remove("rendered");canvas.tabIndex=-1},opts);
    surface.addEventListener("webglcontextrestored",()=>{first=true;schedule()},opts);
    return ()=>{
      io.disconnect();ro.disconnect();mo.disconnect();events.abort();cancelAnimationFrame(frame);
      scene.children.forEach(o=>{if(o instanceof T.Mesh){o.geometry.dispose();o.material.dispose()}});
      key.shadow.dispose();
      if(!--count)release=setTimeout(()=>{env.dispose();gl.dispose();shared=undefined},1200)
    };
  }
  return attach;
}
let shared:ReturnType<typeof studio>|undefined;
export function connect(canvas:HTMLCanvasElement,id:number){
  shared??=studio();
  return shared(canvas,id);
}
