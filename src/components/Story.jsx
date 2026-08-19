import storyChef from "../assets/story-chef.jpg";

function Story() {
  return (
    <section
      id="story"
      className="bg-charcoal scroll-mt-20 px-6 py-20 md:py-28"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
        {/* Left column: text content */}
        <div className="flex flex-col gap-6 order-2 md:order-1">
          <span className="font-body text-xs tracking-[0.2em] text-copper uppercase">
            Our Story
          </span>

          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl text-ivory leading-tight">
            Rooted in simplicity. Made with intention.
          </h2>

          <p className="font-body text-base text-sand leading-relaxed max-w-md">
            Ember & Ivory began with a simple idea: create a place where
            thoughtful food and genuine hospitality come together.
          </p>

          <p className="font-body text-base text-sand leading-relaxed max-w-md">
            From seasonal ingredients to the last detail of the room, everything
            is considered. We believe the best meals are not rushed — they are
            shared, remembered, and savored.
          </p>

          <a
            href="#"
            className="font-body text-sm text-copper w-fit mt-2 hover:text-ivory transition-colors duration-200"
          >
            Discover Our Story
          </a>
        </div>

        {/* Right column: chef image */}
        <img
          src={storyChef}
          alt="Chef preparing a seasonal dish in the Ember & Ivory kitchen"
          className="w-full h-72 transition-transform duration-700 hover:scale-[1.02] sm:h-96 md:h-[28rem] object-cover rounded-md order-1 md:order-2"
        />
      </div>
    </section>
  );
}

export default Story;
