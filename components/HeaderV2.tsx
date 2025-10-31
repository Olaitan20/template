import React from 'react'
export default function HeaderV2(){
return (
<header className="p-3 bg-white flex items-center justify-between">
<div style={{display:'flex',gap:12,alignItems:'center'}}>
<div className="w-9 h-9 rounded-full bg-gradient-to-b from-gray-900 to-gray-700 text-white flex items-center justify-center font-bold">dg</div>
<div>
<div className="text-sm font-bold">DNA MENU</div>
<div className="text-xs text-gray-500">Drinks & Prices</div>
</div>
</div>
<div className="flex gap-2"><button className="small-pill">✚</button><button className="small-pill">⋯</button></div>
</header>
)
}