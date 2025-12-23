import Casual from "../assets/styles/casual.png";
import Formal from "../assets/styles/formal.png";
import Party from "../assets/styles/party.png";
import Gym from "../assets/styles/gym.png";
import StyleCard from "./StyleCard"
export default function DressStyle() {
  return (
    <section className="py-20">
      <div className="max-w-[1240px] mx-auto px-6">
        <div className="bg-[#F2F0F1] rounded-3xl p-10">

          <h2 className="text-3xl font-black text-center mb-10">
            BROWSE BY DRESS STYLE
          </h2>

          {/* GRID */}
<div className="grid grid-cols-[repeat(4,minmax(0,1fr))] gap-6">
            
           {/* Casual */}
<StyleCard
  title="Casual"
  image={Casual}
  className="col-span-1 h-[240px]"
  position="object-[50%_50%]"
/>

{/* Formal (wide) */}
<StyleCard
  title="Formal"
  image={Formal}
  className="col-span-3 h-[240px]"
  position="object-[80%_20%]"
/>

{/* Party (wide) */}
<StyleCard
  title="Party"
  image={Party}
  className="col-span-3 h-[240px]"
  position="object-left"
/>

{/* Gym */}
<StyleCard
  title="Gym"
  image={Gym}
  className="col-span-1 h-[240px]"
  position="object-right"
/>

          </div>
        </div>
      </div>
    </section>
  );
}
