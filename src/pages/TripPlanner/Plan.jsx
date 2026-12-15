import { useState } from "react";

function PlanYourTrip( { selectedCities =[]} ) {

  const [cities, setCities] = useState(selectedCities);
  const [submitted, setSubmitted] = useState(false);
  const [interests, setInterests] = useState([]);
  const [budget, setBudget] = useState("");
  const [stay, setStay] = useState("");

  const toggleCity = (city) => {
    if (cities.includes(city)) {
      setCities(cities.filter((c) => c !== city));
    } else {
      setCities([...cities, city]);
    }
  };

  const toggleInterest = (interest) => {
    if (interests.includes(interest)) {
      setInterests(interests.filter((i) => i !== interest));
    } else {
      setInterests([...interests, interest]);
    }
  };

  const resetPage = () => {
    window.location.reload();
  };

  const choiceStyle = (selected) =>
    `choice-btn border border-thara-gold rounded-xl px-5 py-3 transition
    ${selected
      ? "bg-thara-green text-white border-thara-green"
      : "bg-[#FBF7EF] text-thara-bg hover:bg-thara-green hover:text-white"
    }`;

  return (

    <div className="min-h-screen bg-thara-text text-thara-bg px-6 py-10">

      <h1 className="text-center text-4xl font-heading mb-3">
        Plan Your Trip
      </h1>

      <p className="text-center mb-10">
        Create your perfect journey through Palestine
      </p>
{selectedCities.length > 0 && (
  <section className="max-w-5xl mx-auto mb-8 bg-[#FBF7EF] border border-[#C9993F] rounded-2xl p-6">
    <h2 className="text-2xl font-heading mb-5 text-[#1C1F17]">
      My Selected Destinations
    </h2>

    <div className="flex flex-wrap gap-3">
      {selectedCities.map((city) => (
        <span
          key={city}
          className="bg-[#2F4A3A] text-white px-5 py-3 rounded-xl"
        >
          {city} ✓
        </span>
      ))}
    </div>
  </section>
)}
      <main className="max-w-5xl mx-auto px-6 md:px-10">

        {/* cities */}

        <section className="border border-thara-gold bg-[#FBF7EF] p-6 rounded-2xl mb-6">

          <h2 className="text-2xl font-heading mb-5">
            Where do you want to go?
          </h2>

          <div className="flex flex-wrap gap-3">

            {["Gaza", "Jericho", "Ramallah", "Bethlehem", "Jerusalem", "Nablus", "Hebron"].map((city) => (

              <button
                type="button"
                key={city}
                onClick={() => toggleCity(city)}
                className={choiceStyle(cities.includes(city))}
              >
                {city}
              </button>

            ))}

          </div>
        </section>


        {/* dates */}

        <section className="border border-thara-gold bg-[#FBF7EF] p-6 rounded-2xl mb-6">

          <h2 className="text-2xl font-heading mb-5">
            When are you traveling?
          </h2>

          <div className="grid md:grid-cols-2 gap-5">

            <div>
              <label className="block mb-2">Arrival Date</label>
              <input
                type="date"
                className="w-full border border-thara-gold rounded-lg p-3 bg-white"
              />
            </div>

            <div>
              <label className="block mb-2">Departure Date</label>
              <input
                type="date"
                className="w-full border border-thara-gold rounded-lg p-3 bg-white"
              />
            </div>

          </div>

          <label className="flex items-center gap-2 mt-5">
            <input type="checkbox" />
            My dates are flexible
          </label>

        </section>


        {/* interests */}

        <section className="border border-thara-gold bg-[#FBF7EF] p-6 rounded-2xl mb-6">

          <h2 className="text-2xl font-heading mb-5">
            What are you interested in?
          </h2>

          <div className="flex flex-wrap gap-3">

            {[
              "Heritage & History",
              "Religious",
              "Nature & Hiking",
              "Food & Local Experiences",
              "Crafts & Workshops",
              "Markets & Shopping",
              "Photography",
              "Culture & Festivals"
            ].map((interest) => (

              <button
                type="button"
                key={interest}
                onClick={() => toggleInterest(interest)}
                className={choiceStyle(interests.includes(interest))}
              >
                {interest}
              </button>

            ))}

          </div>
        </section>


        {/* budget */}

        <section className="border border-thara-gold bg-[#FBF7EF] p-6 rounded-2xl mb-6">

          <h2 className="text-2xl font-heading mb-5">
            Budget per person per day?
          </h2>

          <div className="grid md:grid-cols-3 gap-4">

            {[
              { name: "Economy", price: "Under $50" },
              { name: "Moderate", price: "$50 - $100" },
              { name: "Premium", price: "$100+" }
            ].map((item) => (

              <button
                type="button"
                key={item.name}
                onClick={() => setBudget(item.name)}
                className={choiceStyle(budget === item.name)}
              >
                <span className="block font-semibold">{item.name}</span>
                <span className="block text-sm mt-1">{item.price}</span>
              </button>

            ))}

          </div>
        </section>


        {/* stay */}

        <section className="border border-thara-gold bg-[#FBF7EF] p-6 rounded-2xl mb-6">

          <h2 className="text-2xl font-heading mb-5">
            Where would you like to stay?
          </h2>

          <div className="flex flex-wrap gap-3">

            {[
              "Hotel",
              "Guesthouse",
              "Local family stay",
              "No preference"
            ].map((item) => (

              <button
                type="button"
                key={item}
                onClick={() => setStay(item)}
                className={choiceStyle(stay === item)}
              >
                {item}
              </button>

            ))}

          </div>
        </section>


        {/* extra options */}

        <section className="border border-thara-gold bg-[#FBF7EF] p-6 rounded-2xl mb-6">

          <h2 className="text-2xl font-heading mb-5">
            Anything extra?
          </h2>

          <div className="grid md:grid-cols-2 gap-4">

            {[
              "Guided tours",
              "Cooking class",
              "Include local products shopping",
              "Wheelchair accessible",
              "Vegetarian meals"
            ].map((item) => (

              <label key={item} className="flex items-center gap-3">
                <input type="checkbox" className="accent-[#2F4A3A]" />
                {item}
              </label>

            ))}

          </div>
        </section>


      
{/* details */}

<form
  onSubmit={(e) => {
    e.preventDefault();
    setSubmitted(true);
  }}
  className="border border-thara-gold bg-[#FBF7EF] p-6 rounded-2xl mb-6"
>
  <h2 className="text-2xl font-heading mb-5">
    Your details
  </h2>

  <div className="grid md:grid-cols-2 gap-5">

    <div>
      <label className="block mb-2">Full Name</label>
      <input
        type="text"
        required
        placeholder="Your full name"
        className="w-full border border-thara-gold rounded-lg p-3 bg-white"
      />
    </div>

    <div>
      <label className="block mb-2">Email</label>
      <input
        type="email"
        required
        placeholder="name@example.com"
        className="w-full border border-thara-gold rounded-lg p-3 bg-white"
      />
    </div>

    <div className="md:col-span-2">
      <label className="block mb-2">Phone</label>
      <input
        type="tel"
        required
        placeholder="Your phone number"
        className="w-full border border-thara-gold rounded-lg p-3 bg-white"
      />
    </div>

    <div className="md:col-span-2">
      <label className="block mb-2">Special Requests</label>
      <textarea
        rows="4"
        placeholder="Write your requests here..."
        className="w-full border border-thara-gold rounded-lg p-3 bg-white"
      ></textarea>
    </div>

  </div>

  <button
    type="submit"
    className="mt-6 bg-thara-green text-white px-8 py-3 rounded-xl hover:bg-thara-bg transition"
  >
    Send Message
  </button>

  {submitted && (
    <div className="mt-5 bg-thara-green text-white p-4 rounded-xl text-center">
      <p className="font-semibold">
        ✓ Trip Request Submitted!
      </p>
      <p className="text-sm mt-1">
        Your trip request has been received successfully.
      </p>
    </div>
  )}
</form>

      </main>

    </div>
  );
}

export default PlanYourTrip;