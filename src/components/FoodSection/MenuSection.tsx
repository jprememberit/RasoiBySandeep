import CircularGallery from "../CircularGallery";

type GalleryItem = { image: string; text: string };

const items: GalleryItem[] = [
  { image: "/assets/food-1.jpg", text: "Butter Chicken" },
  { image: "/assets/food-2.jpg", text: "Chana Masala" },
  { image: "/assets/food-3.jpg", text: "Dal Makhani" },
  { image: "/assets/food-4.jpg", text: "Jeera Rice" },
  { image: "/assets/food-5.jpg", text: "Naan" },
  { image: "/assets/food-6.jpg", text: "Shai Paneer" },
];

export default function MenuSection() {
  return (
    <section id="menu" className="w-full overflow-hidden">

      <div className="w-full px-0 py-14 md:py-20">
        <h2
          style={{ fontFamily: "Orbitron" }}
          className="mb-16 text-center text-4xl font-semibold text-white md:text-4xl"
        >
          Eat what you enjoy
        </h2>

        <div className="relative mx-auto h-[130] w-full md:h-150">
          <CircularGallery
            items={items}
            bend={3}
            textColor="#ffffff"
            borderRadius={0.05}
            scrollEase={0.02}
            scrollSpeed={2}
            font="bold 28px Orbitron"
          />
        </div>
      </div>
    </section>
  );
}
