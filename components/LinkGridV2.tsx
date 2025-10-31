import React from 'react'
export default function LinkGridV2(){
const items = ['Tiktok','Instagram','Whatsapp','Snapchat','Website']
return (
<div className="grid grid-cols-2 gap-2">
{items.map(it=> <button key={it} className="p-3 small-pill text-sm">{it}</button>)}
</div>
)
}