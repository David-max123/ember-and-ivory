import heroRestaurant from "../assets/hero-restaurant.jpg";

function Hero() {
  return (
    <section id="top" className="min-h-screen bg-ivory px-6 py-20 md:py-28">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
        {/* Left column: text content */}
        <div className="flex flex-col gap-6">
          <span className="font-body text-xs tracking-[0.2em] text-copper uppercase">
            Contemporary Dining
          </span>

          <h1 className="font-heading text-5xl sm:text-6xl md:text-7xl text-ember leading-[1.05]">
            Good food.
            <br />
            Slow moments.
          </h1>

          <p className="font-body text-base md:text-lg text-charcoal leading-relaxed max-w-md">
            A thoughtful dining experience built around seasonal ingredients,
            warm hospitality, and the simple pleasure of being together.
          </p>

          <button
            type="button"
            className="font-body text-sm bg-ember text-ivory px-7 py-3 rounded-sm w-fit mt-2 hover:bg-copper hover:-translate-y-1 transition-all duration-300"
          >
            Reserve a Table
          </button>
        </div>

        {/* Right column: hero image */}
        <img
          src={heroRestaurant}
          alt="Warmly lit restaurant dining room with elegant interior design"
          className="w-full h-72 sm:h-96 md:h-[32rem] object-cover rounded-md"
        />
      </div>
    </section>
  );
}

export default Hero;
