"use client";
import Image from "next/image";
import {useRef,useState} from "react";
import type {Certificate} from "@/data/content";
import {ExtLink} from "../ext-link";

export function Deck({cards}:{cards:Certificate[]}){
  const [index,set]=useState(0);
  const start=useRef(0),swiped=useRef(false);
  const n=cards.length, current=cards[index];
  function step(dir:number){set(i=>(i+dir+n)%n)}
  return <div className="deck" onKeyDown={e=>{
    if(["ArrowLeft","ArrowRight"].includes(e.key)){
      e.preventDefault();step(e.key==="ArrowRight"?1:-1);
    }
  }}>
    <div className="hand" onTouchStart={e=>{start.current=e.touches[0].clientX;swiped.current=false}}
      onTouchEnd={e=>{
        const d=e.changedTouches[0].clientX-start.current;
        if(Math.abs(d)>44){swiped.current=true;step(d<0?1:-1)}
      }}>
      {cards.map((c,i)=>{
        const pos=(i-index+n+Math.floor(n/2))%n-Math.floor(n/2);
        return <button type="button" className="sheet" key={c.id} aria-hidden={pos!==0}
          tabIndex={pos===0?0:-1} aria-label={"View certificate: "+c.name}
          data-c41={pos===0?i:undefined}
          style={{transform:"translateX("+pos*62+"%) translateZ("+Math.abs(pos)*-115+"px) rotateY("+pos*-34+"deg)",opacity:Math.abs(pos)>1?0:1,zIndex:5-Math.abs(pos),pointerEvents:Math.abs(pos)>1?"none":"auto"}}
          onClick={e=>{
            if(swiped.current&&e.detail){swiped.current=false;e.stopPropagation();return}
            if(pos)set(i);
          }}>
          <Image src={c.image.src} alt="" width={c.image.width} height={c.image.height} sizes="(max-width: 720px) 64vw, 460px" draggable={false}/>
        </button>;
      })}
    </div>
    <div className="turns">
      <button type="button" aria-label="Previous certificate" onClick={()=>step(-1)}>←</button>
      <span>0{index+1} / 0{n}</span>
      <button type="button" aria-label="Next certificate" onClick={()=>step(1)}>→</button>
    </div>
    <div aria-live="polite">
      <h3>{current.name}</h3>
      <p className="mut">{current.issuer} · {current.issued}</p>
      <button type="button" className="tl" data-c41={index}>View certificate</button>
      {current.verifyUrl&&<ExtLink href={current.verifyUrl}>{current.linkLabel||"Verify"}</ExtLink>}
    </div>
  </div>;
}
