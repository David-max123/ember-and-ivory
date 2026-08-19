function Experience() {
  const experiences = [
    {
      title: "Seasonal Ingredients",
      description:
        "Our menu follows the rhythm of the seasons, celebrating ingredients at their freshest and most expressive.",
    },
    {
      title: "Thoughtful Hospitality",
      description:
        "Warm, attentive service without the formality. Every detail is considered so you can simply settle in.",
    },
    {
      title: "Slow Moments",
      description:
        "Good food deserves time. Come for dinner, stay for the conversation, and let the evening unfold naturally.",
    },
  ];

  return (
    <section
      id="experience"
      className="scroll-mt-20 bg-ember text-ivory px-6 py-20 md:py-28"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section heading */}
        <div className="max-w-2xl mb-16">
          <span className="font-body text-xs tracking-[0.2em] text-copper uppercase">
            The Experience
          </span>

          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl leading-tight mt-4">
            More than a meal.
            <br />A moment worth keeping.
          </h2>
        </div>

        {/* Experience items */}
        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-ivory/20">
          {experiences.map((experience, index) => (
            <article
              key={experience.title}
              className={`group py-8 md:px-8 ${
                index !== 0 ? "md:border-l border-ivory/20" : ""
              }`}
            >
              <span className="font-body text-sm text-copper transition-opacity duration-300 group-hover:opacity-60">
                0{index + 1}
              </span>

              <h3 className="font-heading text-2xl mt-5 mb-4 transition-colors duration-300 group-hover:text-copper">
                {experience.title}
              </h3>

              <p className="font-body text-sm leading-relaxed text-ivory/70">
                {experience.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
