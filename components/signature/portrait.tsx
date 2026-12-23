"use client";
import Image from "next/image";
import {createPortal} from "react-dom";
import {useRef,useState} from "react";
import {profile} from "@/data/content";

export function Portrait({editorial=false}:{editorial?:boolean}){
  const [open,setOpen]=useState(false);
  const trigger=useRef<HTMLButtonElement>(null);
  const photo=profile.portrait;
  return <>
    <button type="button" ref={trigger} aria-label="View full portrait of Nizam Zahrani" aria-haspopup="dialog"
      className={editorial?"nz-editorial":"nz-headshot"} onClick={()=>setOpen(true)}>
      <span>
        <Image src={editorial?photo.src:"/images/portrait-hero.jpg"} width={editorial?photo.width:1020} height={editorial?photo.height:1275}
          alt="Nizam Zahrani" priority={!editorial} sizes={editorial?"(max-width: 600px) 86vw, 520px":"165px"} quality={90}/>
      </span>
    </button>
    {open&&createPortal(<dialog aria-label="Portrait of Nizam Zahrani" className="nz-portrait-dialog"
      ref={node=>{if(node&&!node.open)node.showModal()}}
      onClick={e=>{if(e.target===e.currentTarget)e.currentTarget.close()}}
      onClose={()=>{setOpen(false);trigger.current?.focus({preventScroll:true})}}>
      <Image src={photo.src} width={photo.width} height={photo.height} alt="Nizam Zahrani" sizes="(max-width: 800px) 94vw, 850px" quality={90}/>
      <button type="button" aria-label="Close portrait" onClick={e=>e.currentTarget.closest("dialog")?.close()}>×</button>
    </dialog>,document.body)}
  </>;
}
