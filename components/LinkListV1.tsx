import React from 'react'
import { IconTikTok, IconInsta, IconWhatsApp, IconSnap } from '../components/icons'

export default function LinkListV1() {
  const items = [
    { label: 'TikTok', icon: <IconTikTok />, href: 'https://www.tiktok.com/@clubdnalagos?_t=ZS-90MieW3lHCZ&_r=1' },
    { label: 'Follow Our Instagram', icon: <IconInsta />, href: 'https://www.instagram.com/clubdnalagos' },
    { label: 'WhatsApp', icon: <IconWhatsApp />, href: 'https://wa.link/k7egap' },
    { label: 'Add On Snapchat', icon: <IconSnap />, href: 'https://snapchat.com/t/finKlDlh' },
  ]

  return (
    <div className="space-y-4">
      {items.map((it) => (
        <a
          key={it.label}
          href={it.href}
          className="flex items-center gap-3 bg-[#FFFFFF]/30 text-white px-4 py-3 font-medium  shadow-md active:scale-[0.98] transition-transform duration-150"
        >
          <div className="flex-shrink-0">{it.icon}</div>
          <span className="truncate">{it.label}</span>
        </a>
      ))}

      {/* ✅ Website button */}
      <a
        href="https://dnabygaza.com" 
        target="_blank"
        rel="noopener noreferrer"
        className="block text-center bg-[#FFFFFF]/30 text-white font-bold py-3 my-6 shadow-md active:scale-[0.97] transition-transform duration-150"
      >
        Checkout our website
      </a>
    </div>
  )
}

