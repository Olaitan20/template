'use client'

import { useState } from 'react'
import Image from 'next/image'
import Frame from '../../components/frame'
import HeaderV1 from '../../components/HeaderV1'
import TabsV1 from '../../components/TabsV1'
import LinkListV1 from '../../components/LinkListV1'
import DnaFormV1 from '../../components/DnaFormV1'
import AccordionV2 from '../../components/AccordionV2'
import { MENU } from '../../data/menu'

export default function Home() {
  const [tab, setTab] = useState<'links' | 'menu'>('links')

  return (
    <main className="bg-black min-h-screen w-full overflow-x-hidden">
      <Frame>
        {/* Header + Tabs */}
        <div className="bg-white STICKY top-0 z-20">
          <HeaderV1 />
          <div className=''>

          <TabsV1 value={tab} onChange={setTab} />
          </div>
        </div>

        {/* Main content area */}
        <div className="relative w-full min-h-[75vh] overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0 z-0">
            <Image
              src="/Rectangle 39.png"
              alt="Background"
              fill
              className="object-cover object-bottom"
              priority
            />
          </div>

          {/* Content */}
          <div className="relative z-10 w-full px-4 sm:px-6 md:px-8 py-6 max-w-md mx-auto">
            {tab === 'links' && (
              <div className="mb-6">
                <DnaFormV1 />
              </div>
            )}

            {tab === 'links' ? (
              <LinkListV1 />
            ) : (
              <div className="space-y-4">
                {Object.entries(MENU).map(([k, v]) => (
                  <AccordionV2 key={k} title={k} items={v} />
                ))}
              </div>
            )}
          </div>
        </div>
      </Frame>
    </main>
  )
}




