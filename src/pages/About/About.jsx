import storyImage from "../../assets/about-story.jpg";

function About() {
return (
<main className="min-h-screen bg-[#F3EBDD] text-[#1C1F17]">

  <section className="text-center px-6 py-20">
    <h1 className="font-[var(--font-heading)] text-6xl md:text-7xl">
      Our Story
    </h1>

    <p className="font-[var(--font-heading)] italic text-xl mt-5">
      Every city holds a story. We help you unlock it.
    </p>

    <div className="flex justify-center items-center gap-3 mt-6">
      <div className="w-16 border-t border-[#C9993F]"></div>
      <span className="text-[#C9993F]">◆</span>
      <div className="w-16 border-t border-[#C9993F]"></div>
    </div>
  </section>

  <section className="max-w-6xl mx-auto px-6 py-10">
    <div className="flex flex-col md:flex-row items-center justify-between gap-8">

      <div className="w-full md:w-1/2">
        <img
          src={storyImage}
          alt="Palestinian city"
          className="w-full h-80 object-cover rounded-xl"
        />
      </div>

      <div className="w-full md:w-1/2 bg-white rounded-xl border border-[#D8CDBB] p-8 md:p-10">
        <p className="text-[#C9993F] text-sm tracking-widest mb-4">
          HERITAGE & ROOTS
        </p>

        <h2 className="font-[var(--font-heading)] text-4xl mb-6">
          Why THARA?
        </h2>

        <p className="text-[#514D43] leading-8">
          Thara (ثرى) means the soil, the earth beneath our feet.
          We bring together the places, flavors and crafts of Palestine
          in one journey, from the doors of its cities to the hands
          of its makers.
        </p>
      </div>

    </div>
  </section>

  <section className="max-w-6xl mx-auto px-6 py-16">

    <h2 className="font-[var(--font-heading)] text-4xl md:text-5xl text-center mb-10">
      How It Works
    </h2>

    <div className="flex flex-col md:flex-row justify-between gap-6">

      <div className="w-full md:w-1/3 bg-white rounded-xl border border-[#D8CDBB] p-8 text-center">
        <div className="text-3xl text-[#C9993F] mb-6">♙</div>

        <h3 className="font-[var(--font-heading)] text-2xl mb-4">
          1. Choose a Door
        </h3>

        <p className="text-[#514D43]">
          Pick one of the seven cities.
        </p>
      </div>

      <div className="w-full md:w-1/3 bg-white rounded-xl border border-[#D8CDBB] p-8 text-center">
        <div className="text-3xl text-[#C9993F] mb-6">⚿</div>

        <h3 className="font-[var(--font-heading)] text-2xl mb-4">
          2. Turn the Key
        </h3>

        <p className="text-[#514D43]">
          Unlock the story of the city.
        </p>
      </div>

      <div className="w-full md:w-1/3 bg-white rounded-xl border border-[#D8CDBB] p-8 text-center">
        <div className="text-3xl text-[#C9993F] mb-6">◈</div>

        <h3 className="font-[var(--font-heading)] text-2xl mb-4">
          3. Discover
        </h3>

        <p className="text-[#514D43]">
          Plan your trip and take a piece of Palestine home.
        </p>
      </div>

    </div>
  </section>

  <section className="max-w-6xl mx-auto px-6 py-16">

    <h2 className="font-[var(--font-heading)] text-4xl md:text-5xl text-center mb-10">
      What We Believe
    </h2>

    <div className="flex flex-col md:flex-row justify-between gap-6">

      <div className="w-full md:w-1/3 bg-white rounded-xl border border-[#D8CDBB] p-8 text-center">
        <div className="w-12 h-12 mx-auto rounded-full bg-[#1C1F17] flex items-center justify-center text-[#C9993F] text-2xl mb-5">
          ✧
        </div>

        <h3 className="font-[var(--font-heading)] text-2xl mb-4">
          Authentic
        </h3>

        <p className="text-[#514D43]">
          Real places and real makers.
        </p>
      </div>

      <div className="w-full md:w-1/3 bg-white rounded-xl border border-[#D8CDBB] p-8 text-center">
        <div className="w-12 h-12 mx-auto rounded-full bg-[#1C1F17] flex items-center justify-center text-[#C9993F] text-2xl mb-5">
          ♡
        </div>
        <h3 className="font-[var(--font-heading)] text-2xl mb-4">
          Local
        </h3>

        <p className="text-[#514D43]">
          Every purchase supports Palestinian craft.
        </p>
      </div>

      <div className="w-full md:w-1/3 bg-white rounded-xl border border-[#D8CDBB] p-8 text-center">
        <div className="w-12 h-12 mx-auto rounded-full bg-[#1C1F17] flex items-center justify-center text-[#C9993F] text-2xl mb-5">
          ▤
        </div>

        <h3 className="font-[var(--font-heading)] text-2xl mb-4">
          Story-first
        </h3>

        <p className="text-[#514D43]">
          Every product and place has a story.
        </p>
      </div>

    </div>
  </section>

  <section className="max-w-6xl mx-auto px-6 py-16">
    <div className="bg-[#2F4A3A] rounded-2xl text-center px-6 py-14">

      <h2 className="font-[var(--font-heading)] text-3xl md:text-5xl text-[#F3EBDD] mb-8">
        Ready to open the first door?
      </h2>

      <a
        href="/cities"
        className="inline-block bg-[#C9993F] text-[#1C1F17] rounded-full px-8 py-4 hover:bg-[#D9AA50]"
      >
        Start Exploring →
      </a>

    </div>
  </section>

</main>
);
}

export default About;