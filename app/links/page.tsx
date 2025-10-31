import Frame from '../../components/frame'
import DnaFormV2 from '../../components/DnaFormV2'
import LinkGridV2 from '../../components/LinkGridV2'
// import Footer from '../../components/Footer'


export default function LinksPage(){
return (
<Frame>
<div className="p-3 bg-white flex items-center justify-between">
<div className="font-bold">Links</div>
<div className="text-xs text-gray-500">@dnabygaza</div>
</div>
<div className="p-3 card-grad rounded m-3">
<DnaFormV2 />
</div>
<div className="p-3">
<LinkGridV2 />
</div>
<div className="p-3">
{/* <Footer /> */}
</div>
</Frame>
)
}