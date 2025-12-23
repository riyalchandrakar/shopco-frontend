import Casual from "../assets/styles/casual.png";
import Formal from "../assets/styles/formal.png";
import Party from "../assets/styles/party.png";
import Gym from "../assets/styles/gym.png";
import StyleCard from "./StyleCard";

export default function DressStyle() {
  return (
    <section className="py-14 md:py-20">
      <div className="max-w-[1240px] mx-auto px-6">
        <div className="bg-[#F2F0F1] rounded-3xl p-6 md:p-10">

          <h2 className="text-2xl md:text-3xl font-black text-center mb-8 md:mb-10">
            BROWSE BY DRESS STYLE
          </h2>

          {/* GRID */}
          <div
            className="
              grid grid-cols-1 gap-4
              md:grid-cols-[repeat(4,minmax(0,1fr))] md:gap-6
            "
          >
            {/* Casual */}
            <StyleCard
              title="Casual"
              image={Casual}
              className="h-[200px] md:col-span-1 md:h-[240px]"
              position="object-[50%_50%]"
            />

            {/* Formal (wide) */}
            <StyleCard
              title="Formal"
              image={Formal}
              className="h-[200px] md:col-span-3 md:h-[240px]"
              position="object-[80%_20%]"
            />

            {/* Party (wide) */}
            <StyleCard
              title="Party"
              image={Party}
              className="h-[200px] md:col-span-3 md:h-[240px]"
              position="object-left"
            />

            {/* Gym */}
            <StyleCard
              title="Gym"
              image={Gym}
              className="h-[200px] md:col-span-1 md:h-[240px]"
              position="object-right"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
