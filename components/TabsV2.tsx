'use client'
import React from 'react'

export default function TabsV2({
  value,
  onChange,
}: {
  value: 'links' | 'menu'
  onChange: (v: 'links' | 'menu') => void
}) {
  return (
    <div
      role="tablist"
      aria-label="primary tabs"
      className="p-2 bg-transparent flex gap-6 justify-center border-b border-gray-700"
    >
      {/* Links Tab */}
      <button
        role="tab"
        aria-selected={value === 'links'}
        onClick={() => onChange('links')}
        className={`relative pb-2 text-lg font-medium transition-colors duration-200 ${
          value === 'links' ? 'text-[#FF0000]' : 'text-gray-300 hover:text-white'
        }`}
      >
        Links
        {value === 'links' && (
          <span className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#FF0000] rounded-full"></span>
        )}
      </button>

      {/* Menu Tab */}
      <button
        role="tab"
        aria-selected={value === 'menu'}
        onClick={() => onChange('menu')}
        className={`relative pb-2 text-lg font-medium transition-colors duration-200 ${
          value === 'menu' ? 'text-[#FF0000]' : 'text-gray-300 hover:text-white'
        }`}
      >
        Menu
        {value === 'menu' && (
          <span className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#FF0000] rounded-full"></span>
        )}
      </button>
    </div>
  )
}
