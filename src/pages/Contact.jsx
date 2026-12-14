import pal from "../assets/pal.png";

function Contact() {

  return (
    <div className="bg-thara-text min-h-screen text-thara-bg">
      <section>
        <h1 className="text-3xl text-thara-bg text-center mt-3">Get in touch</h1>
        <h3 className="text-center mt-2"><i>we would love to hear from you</i></h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mx-auto max-w-6xl my-8">

          <main className="border border-[#D8C7A5] bg-[#FBF7EF] p-6 rounded-2xl">
            <form onSubmit={(e) => e.preventDefault()}>

              <section>
                <label className="font-bold">Full name</label><br />
                <input type="text" placeholder="your full name" className="border border-thara-bg bg-white rounded-lg w-full p-2 mb-4" />

                <label className="font-bold">Email</label><br />
                <input type="email" placeholder="Enter your email" className="border border-thara-bg bg-white rounded-lg w-full p-2 mb-4" />

                <label className="font-bold">Subject</label><br />
                <input type="text" placeholder="How can we help you?" className="border border-thara-bg bg-white rounded-lg w-full p-2 mb-4" />

                <label className="font-bold">Message</label><br />
                <textarea placeholder="Write your message here..." className="border border-thara-bg bg-white rounded-lg w-full p-2 mb-4"></textarea>

                <input type="submit" value="send message" className="border border-thara-bg bg-thara-green text-white rounded-lg w-full p-2" />
              </section>

            </form>
          </main>

          <aside className="border border-[#D8C7A5] bg-[#FBF7EF] p-6 rounded-2xl w-fit">
            <h2 className="text-2xl text-thara-green mb-6">
              Contact Information
            </h2>

            <p className="font-bold text-thara-green">EMAIL</p>
            <p className="mb-6">hello@thara.ps</p>

            <p className="font-bold text-thara-green">PHONE</p>
            <p className="mb-6">+970 000 000 000</p>

            <p className="font-bold text-thara-green">LOCATION</p>
            <p>Palestine</p>

            <img
              src={pal}
              alt="Palestine"
              className="w-full h-64 object-contain rounded-xl"
            />

          </aside>

        </div>
      </section>
    </div>
  );
}

export default Contact;