import { useState } from "react";

function Contact() {
  const [showForm, setShowForm] = useState(false);

  return (
    <section id="contact" className="scroll-mt-20 bg-ivory px-6 py-20 md:py-28">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-start">
          {/* Left side */}
          <div>
            <span className="font-body text-xs tracking-[0.2em] text-copper uppercase">
              Come Dine With Us
            </span>

            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl text-ember leading-tight mt-4">
              Make an evening
              <br />
              of it.
            </h2>

            <p className="font-body text-sm text-charcoal leading-relaxed mt-6 max-w-md">
              Join us for an evening of thoughtful food, warm hospitality, and
              good conversation. Whether it is a quiet dinner for two or a table
              shared with friends, there is always a place for you at Ember &
              Ivory.
            </p>

            <button
              type="button"
              onClick={() => setShowForm(true)}
              className="mt-8 bg-ember text-ivory px-7 py-3 font-body text-sm tracking-wide hover:bg-copper hover:-translate-y-1 transition-all duration-300"
            >
              Reserve a Table
            </button>

            {showForm && (
              <div className="mt-10 border-t border-ember/20 pt-8">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-heading text-2xl sm:text-3xl text-ember">
                    Reserve your table
                  </h3>

                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="font-body text-sm text-charcoal hover:text-copper transition-colors"
                  >
                    Close
                  </button>
                </div>

                <form
                  onSubmit={(event) => {
                    event.preventDefault();
                    alert(
                      "Thank you! Your reservation request has been received.",
                    );
                    setShowForm(false);
                  }}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-6"
                >
                  {/* Name */}
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="name"
                      className="font-body text-xs tracking-wide text-charcoal"
                    >
                      Name
                    </label>

                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      className="border border-ember/20 bg-transparent px-4 py-3 rounded-sm font-body text-sm outline-none focus:border-copper focus:ring-1 focus:ring-copper/20 transition-all duration-300"
                      placeholder="Your name"
                    />
                  </div>

                  {/* Email */}
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="email"
                      className="font-body text-xs tracking-wide text-charcoal"
                    >
                      Email
                    </label>

                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      className="border border-ember/20 bg-transparent px-4 py-3 rounded-sm font-body text-sm outline-none focus:border-copper focus:ring-1 focus:ring-copper/20 transition-all duration-300"
                      placeholder="you@example.com"
                    />
                  </div>

                  {/* Date */}
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="date"
                      className="font-body text-xs tracking-wide text-charcoal"
                    >
                      Date
                    </label>

                    <input
                      id="date"
                      name="date"
                      type="date"
                      required
                      className="border border-ember/20 bg-transparent px-4 py-3 rounded-sm font-body text-sm outline-none focus:border-copper focus:ring-1 focus:ring-copper/20 transition-all duration-300"
                    />
                  </div>

                  {/* Time */}
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="time"
                      className="font-body text-xs tracking-wide text-charcoal"
                    >
                      Time
                    </label>

                    <input
                      id="time"
                      name="time"
                      type="time"
                      required
                      className="border border-ember/20 bg-transparent px-4 py-3 rounded-sm font-body text-sm outline-none focus:border-copper focus:ring-1 focus:ring-copper/20 transition-all duration-300"
                    />
                  </div>

                  {/* Guests */}
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="guests"
                      className="font-body text-xs tracking-wide text-charcoal"
                    >
                      Guests
                    </label>

                    <select
                      id="guests"
                      name="guests"
                      required
                      className="border border-ember/20 bg-ivory px-4 py-3 rounded-sm font-body text-sm outline-none focus:border-copper focus:ring-1 focus:ring-copper/20 transition-all duration-300"
                      defaultValue=""
                    >
                      <option value="" disabled>
                        Select guests
                      </option>
                      <option value="1">1 Guest</option>
                      <option value="2">2 Guests</option>
                      <option value="3">3 Guests</option>
                      <option value="4">4 Guests</option>
                      <option value="5">5 Guests</option>
                      <option value="6">6 Guests</option>
                      <option value="7">7 Guests</option>
                      <option value="8">8 Guests</option>
                    </select>
                  </div>

                  {/* Phone */}
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="phone"
                      className="font-body text-xs tracking-wide text-charcoal"
                    >
                      Phone
                    </label>

                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      className="border border-ember/20 bg-transparent px-4 py-3 rounded-sm font-body text-sm outline-none focus:border-copper focus:ring-1 focus:ring-copper/20 transition-all duration-300"
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>

                  {/* Submit */}
                  <div className="sm:col-span-2">
                    <button
                      type="submit"
                      className="w-full bg-ember text-ivory px-7 py-3 rounded-sm font-body text-sm tracking-wide hover:bg-copper hover:-translate-y-0.5 transition-all duration-300"
                    >
                      Request Reservation
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>

          {/* Right side */}
          <div className="border-t border-ember/20 pt-8">
            <div className="mb-8">
              <span className="font-body text-xs tracking-[0.15em] text-copper uppercase">
                Opening Hours
              </span>

              <div className="mt-4 font-body text-sm text-charcoal leading-loose">
                <p>Tuesday — Thursday: 5:00 PM — 10:00 PM</p>
                <p>Friday — Saturday: 5:00 PM — 11:00 PM</p>
                <p>Sunday: 4:00 PM — 9:00 PM</p>
                <p>Monday: Closed</p>
              </div>
            </div>

            <div className="mb-8">
              <span className="font-body text-xs tracking-[0.15em] text-copper uppercase">
                Location
              </span>

              <p className="font-body text-sm text-charcoal leading-relaxed mt-4">
                18 Ember Lane
                <br />
                The City Centre
              </p>
            </div>

            <div>
              <span className="font-body text-xs tracking-[0.15em] text-copper uppercase">
                Contact
              </span>

              <p className="font-body text-sm text-charcoal leading-relaxed mt-4">
                hello@emberandivory.com
                <br />
                +1 (555) 014-2026
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
