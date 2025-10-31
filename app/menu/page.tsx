

import Frame from '../../components/frame'
import HeaderV2 from '../../components/HeaderV2'
import AccordionV2 from '../../components/AccordionV2'
import { MENU } from '../../data/menu'


export default function MenuPage(){
return (
<Frame>
<HeaderV2 />
<div className="p-3">
{Object.entries(MENU).map(([k,v]) => <AccordionV2 key={k} title={k} items={v} />)}
</div>
</Frame>
)
}