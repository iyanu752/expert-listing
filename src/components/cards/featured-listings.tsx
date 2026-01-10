import React from "react";
import Feature1 from "@/assets/feature1.jpg"
import Feature2 from "@/assets/feature2.jpg"
import Feature3 from "@/assets/feature3.jpg"
type Listing = {
  tag: string;
  title: string;
  image: string;
  position: string;
};

const listings: Listing[] = [
  {
    tag: "MOST CLICKED",
    title: "Urban Prime Plaza Premiere",
    image: Feature1,
    position: "object-top",
  },
  {
    tag: "MOST WATCHLISTED",
    title: "Urban Prime Plaza Premiere",
    image: Feature2,
    position: "object-center",
  },
  {
    tag: "HOTTEST LISTING",
    title: "Urban Prime Plaza Premiere",
    image: Feature3,
    position: "object-bottom",
  },
];


const FeaturedListings: React.FC = () => {
  return (
    <div className="w-full">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {listings.map((item, index) => (
          <div
            key={index}
            className="relative h-55 overflow-hidden rounded-xl group"
          >

            <img
              src={item.image}
              alt={item.title}
               className={`absolute inset-0 h-full w-full object-cover ${item.position} transition-transform duration-500 group-hover:scale-105`}
            />

            <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent" />

            <div className="absolute bottom-4 left-4 right-4 text-white">
              <p className="text-[14px] font-medium  tracking-wide">
                {item.tag}
              </p>
              <h3 className="text-[18px] font-semibold leading-snug">
                {item.title}
              </h3>

              <div className="mt-2 items-center justify-center flex gap-1">
                {[0, 1, 2, 3, 4].map((dot) => (
                  <span
                    key={dot}
                    className={`h-1.5 w-1.5 rounded-full ${
                      dot === 0 ? "bg-white" : "bg-white/40"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeaturedListings;
