"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

export function View({id,label,children}:{id:number;label:string;children:React.ReactNode}){
  const ref=useRef<HTMLCanvasElement>(null);
  useEffect(()=>{
    const el=ref.current!;
    let closed=false,dispose:(()=>void)|undefined;
    const observer=new IntersectionObserver(([entry])=>{
      if(!entry.isIntersecting)return;
      observer.disconnect();
      import("./renderer").then(({connect})=>{
        if(!closed)dispose=connect(el,id);
      }).catch(()=>{ /* Original artwork stays visible without WebGL. */ });
    },{rootMargin:"300px"});
    observer.observe(el);
    return ()=>{closed=true;observer.disconnect();dispose?.()};
  },[id]);
  return <div className="scale-view">
    <div className="still-art">{children}</div>
    <canvas ref={ref} tabIndex={-1} role="img" aria-label={label+". Drag or use left and right arrows to rotate. Home resets the camera."}/>
    <span aria-hidden="true">↔ &nbsp; Drag to rotate</span>
  </div>;
}

export function Showcase({items}:{items:{title:string;slug:string;cover:string}[]}){
  const [i,set]=useState(0);
  const item=items[i];
  const targets=["#p-food","#p-approval","#p-clarity","#p-paper"];
  return <div className="showroom">
    <View key={i} id={i} label={item.title}>
      <Image src={item.cover} alt={item.title} width={1200} height={750} sizes="(max-width: 800px) 90vw, 45vw"/>
    </View>
    <div className="show-copy">
      <div className="turns">
        <button type="button" aria-label="Previous project" onClick={()=>set((i+items.length-1)%items.length)}>←</button>
        <span>0{i+1} / 0{items.length}</span>
        <button type="button" aria-label="Next project" onClick={()=>set((i+1)%items.length)}>→</button>
      </div>
      <h3 aria-live="polite">{item.title}</h3>
      <Link className="tl" href={"/work/"+item.slug}>Read case study →</Link>
      {targets[i] && <a className="tl" href={targets[i]}>Try demo ↓</a>}
    </div>
  </div>;
}
