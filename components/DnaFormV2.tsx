'use client'
import React, {useRef} from 'react'
export default function DnaFormV2(){
const nameRef = useRef<HTMLInputElement|null>(null)
const emailRef = useRef<HTMLInputElement|null>(null)
return (
<form className="p-3 card-grad rounded space-y-2" onSubmit={(e)=>{e.preventDefault(); alert(`name:${nameRef.current?.value} email:${emailRef.current?.value}`)}}>
<div className="font-semibold text-sm">DNA Checkup</div>
<input ref={nameRef} placeholder="Name" className="w-full p-2 rounded bg-white/10 text-sm" />
<input ref={emailRef} placeholder="Email" className="w-full p-2 rounded bg-white/10 text-sm" />
<button className="w-full p-2 rounded bg-white text-black font-bold">Submit</button>
</form>
)
}