import React, {useRef,useEffect,useState} from 'react'
import type { MenuItem } from '../data/menu'


export default function AccordionV1({title,items}:{title:string;items:MenuItem[]}){
const ref = useRef<HTMLDivElement|null>(null)
const [open,setOpen] = useState(false)
const [h,setH] = useState('0px')
useEffect(()=>{ if(ref.current) setH(open? `${ref.current.scrollHeight}px`:'0px') },[open])


return (
<div className="mb-3">
<button onClick={()=>setOpen(v=>!v)} className="w-full flex justify-between items-center p-3 small-pill text-white font-bold">
<span>{title}</span>
<span>{open?'▴':'▾'}</span>
</button>


<div style={{maxHeight:h,overflow:'hidden',transition:'max-height 300ms ease'}} className="bg-black/60 text-white mt-2 rounded">
<div ref={ref} className="p-3">
{items.map((it,idx)=> <div key={idx} className="flex justify-between py-1 text-sm border-b border-white/10" ><div>{it.name}</div><div>{it.price}</div></div>)}
</div>
</div>
</div>
)
}