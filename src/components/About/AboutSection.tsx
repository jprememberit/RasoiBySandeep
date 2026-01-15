import TiltedCard from "../TiltedCard";
import "../TiltedCard.css";



export default function AboutSection() {
  return (
    <section id="about" className="w-full">
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-24">
        <div className="grid items-center gap-12 md:grid-cols-2">
          
          
          <TiltedCard
            imageSrc="/assets/sandeep.jpg"  
            altText="About me image"
            containerHeight="420px"
            containerWidth="100%"
            imageHeight="500px"
            imageWidth="100%"
            rotateAmplitude={12}
            scaleOnHover={1.06}
            showMobileWarning={false}
            showTooltip={false}         
            captionText=""                 
            displayOverlayContent={false}    
          />


         
          <div>
            <h2
              className="mb-4 text-4xl font-semibold text-white md:text-5xl"
              style={{ fontFamily: "Orbitron" }}
            >
              About me
            </h2>

            <p className="mb-4 text-lg leading-relaxed text-white/80">
              My name is Sandeep, and cooking has been a part of my life for as
              long as I can remember. I grew up in a home where spices were
              treated with respect and food was never rushed.
            </p>

            <p className="mb-4 text-lg leading-relaxed text-white/80">
              Over the years, I’ve developed my own approach to Punjabi home
              cooking simple ingredients, slow preparation, and flavors that
              feel warm and familiar. Every dish is made in small batches to
              keep the quality consistent.
            </p>

            <p className="text-lg leading-relaxed text-white/70">
              Rasoi is not a restaurant. It’s my kitchen. And every meal is
              cooked the way I would serve it to my own family.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
