function About() {
  return (
    <main className="bg-[#faf6f1] min-h-screen">

      {/* HERO */}

      <section className="bg-white py-20 px-6">

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">

          {/* TEXT */}

          <div>

            <p className="text-sm tracking-[0.3em] text-[#9b3d5c] font-medium">
              ABOUT SAARÉE
            </p>

            <h1 className="mt-4 font-serif text-5xl md:text-6xl text-[#332525] leading-tight">
              Where Tradition
              <br />
              <span className="text-[#9b3d5c]">
                Meets Elegance
              </span>
            </h1>

            <p className="mt-6 text-lg text-gray-600 leading-relaxed">
              SAARÉE was created with one simple idea — to make
              timeless Indian elegance accessible to every woman.
            </p>

            <p className="mt-4 text-gray-600 leading-relaxed">
              From traditional silk sarees to contemporary
              designer pieces, every saree is carefully selected
              for its beauty, quality and craftsmanship.
            </p>

          </div>


          {/* IMAGE */}

          <div className="relative">

            <img
              src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=80"
              alt="SAARÉE traditional saree"
              className="w-full h-[550px] object-cover rounded-t-[250px] rounded-b-3xl shadow-xl"
            />

          </div>

        </div>

      </section>


      {/* OUR PHILOSOPHY */}

      <section className="py-20 px-6">

        <div className="max-w-4xl mx-auto text-center">

          <p className="text-sm tracking-[0.3em] text-[#9b3d5c] font-medium">
            OUR PHILOSOPHY
          </p>

          <h2 className="mt-4 font-serif text-4xl md:text-5xl text-[#332525]">
            Every Saree Tells a Story
          </h2>

          <p className="mt-6 text-gray-600 text-lg leading-relaxed">
            A saree is more than just clothing. It carries
            tradition, memories and emotions. At SAARÉE, we
            believe every drape should make you feel confident,
            beautiful and connected to your roots.
          </p>

        </div>

      </section>


      {/* VALUES */}

      <section className="bg-white py-20 px-6">

        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-14">

            <p className="text-sm tracking-[0.3em] text-[#9b3d5c] font-medium">
              WHAT WE BELIEVE IN
            </p>

            <h2 className="mt-3 font-serif text-4xl md:text-5xl text-[#332525]">
              Our Values
            </h2>

          </div>


          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            {/* VALUE 1 */}

            <div className="text-center p-8 rounded-2xl bg-[#faf6f1]">

              <div className="mx-auto w-16 h-16 rounded-full bg-[#f5e6ea] text-[#9b3d5c] flex items-center justify-center text-2xl">
                ✦
              </div>

              <h3 className="mt-6 font-serif text-2xl text-[#332525]">
                Quality
              </h3>

              <p className="mt-3 text-gray-600 leading-relaxed">
                We believe beautiful design begins with
                exceptional quality and craftsmanship.
              </p>

            </div>


            {/* VALUE 2 */}

            <div className="text-center p-8 rounded-2xl bg-[#faf6f1]">

              <div className="mx-auto w-16 h-16 rounded-full bg-[#f5e6ea] text-[#9b3d5c] flex items-center justify-center text-2xl">
                ♡
              </div>

              <h3 className="mt-6 font-serif text-2xl text-[#332525]">
                Elegance
              </h3>

              <p className="mt-3 text-gray-600 leading-relaxed">
                We celebrate timeless designs that never
                go out of style.
              </p>

            </div>


            {/* VALUE 3 */}

            <div className="text-center p-8 rounded-2xl bg-[#faf6f1]">

              <div className="mx-auto w-16 h-16 rounded-full bg-[#f5e6ea] text-[#9b3d5c] flex items-center justify-center text-2xl">
                ◇
              </div>

              <h3 className="mt-6 font-serif text-2xl text-[#332525]">
                Tradition
              </h3>

              <p className="mt-3 text-gray-600 leading-relaxed">
                We honour India's rich textile heritage while
                embracing modern fashion.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* CTA */}

      <section className="py-20 px-6 bg-[#9b3d5c]">

        <div className="max-w-3xl mx-auto text-center text-white">

          <h2 className="font-serif text-4xl md:text-5xl">
            Find Your Perfect Saree
          </h2>

          <p className="mt-5 text-white/80 text-lg">
            Explore our collection and discover something
            made for your special moments.
          </p>

          <a
            href="/shop"
            className="inline-block mt-8 bg-white text-[#9b3d5c] px-8 py-4 rounded-full font-medium hover:bg-[#faf6f1] transition"
          >
            SHOP NOW
          </a>

        </div>

      </section>

    </main>
  );
}

export default About;