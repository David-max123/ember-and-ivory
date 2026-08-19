import dishSeaBass from "../assets/dish-sea-bass.jpg";
import dishTagliatelle from "../assets/dish-tagliatelle.jpg";
import dishChicken from "../assets/dish-chicken.jpg";

function Menu() {
  const dishes = [
    {
      name: "Charred Sea Bass",
      description: "Charred sea bass, roasted fennel, citrus beurre blanc.",
      price: "$28",
      image: dishSeaBass,
    },
    {
      name: "Ember Tagliatelle",
      description: "House-made tagliatelle, wild mushrooms, parmesan, herbs.",
      price: "$24",
      image: dishTagliatelle,
    },
    {
      name: "Slow-Roasted Chicken",
      description: "Free-range chicken, seasonal vegetables, rosemary jus.",
      price: "$26",
      image: dishChicken,
    },
  ];

  return (
    <section id="menu" className="scroll-mt-20 bg-ivory px-6 py-20 md:py-28">
      <div className="max-w-6xl mx-auto">
        {/* Section heading */}
        <div className="flex flex-col items-center text-center gap-4 mb-16">
          <span className="font-body text-xs tracking-[0.2em] text-copper uppercase">
            Signature Menu
          </span>

          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl text-ember leading-tight">
            A taste of what's in season.
          </h2>
        </div>

        {/* Dishes grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-10">
          {dishes.map((dish) => (
            <article key={dish.name} className="flex flex-col gap-4 group">
              <img
                src={dish.image}
                alt={dish.name}
                className="w-full h-64 object-cover rounded-md transition-transform duration-500 group-hover:scale-[1.03]"
              />

              <h3 className="font-heading text-xl text-ember transition-colors duration-300 group-hover:text-copper">
                {dish.name}
              </h3>

              <p className="font-body text-sm text-charcoal leading-relaxed">
                {dish.description}
              </p>

              <span className="font-body text-sm text-copper">
                {dish.price}
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Menu;
