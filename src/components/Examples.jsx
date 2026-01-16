import { rsvpAction } from "../app/actions/rsvpAction";
export default function Examples() {
  return (
  <section className="w-full bg-white py-16 px-4 sm:px-6 lg:px-10">
  <div className="max-w-7xl mx-auto flex flex-col-reverse lg:flex-row gap-12 items-center">

    {/* LEFT CONTENT */}
    <div className="w-full lg:w-1/2">

      {/* Heading */}
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#F5AB40] leading-snug mb-6">
        Go behind the curtain with real <br />
        examples and high-scale insights
      </h2>

      {/* Subheading */}
      <p className="text-base sm:text-lg font-medium mb-6">
        You’ll walk away with:
      </p>

      {/* Bullet Points */}
      <div className="space-y-6">
        {[
          "A clear view of the leadership & workforce capabilities that will matter most over the next 24–36 months.",
          "Insights from high-scale operating environments including the former CLO of McDonald’s on what truly scales and what breaks under pressure.",
          "Signals for where capability gaps may already be forming in your organization.",
          "Peer-validated perspectives from leaders running workforce, talent, and transformation ecosystems at scale.",
          "Actionable insights you can take straight into your next exec meeting.",
        ].map((text, index) => (
          <div key={index} className="flex gap-4 items-start">
            <span className="w-[3px] h-[56px] bg-[#F5AB40] mt-1 flex-shrink-0" />
            <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
              {text}
            </p>
          </div>
        ))}
      </div>

      {/* RSVP FORM */}
      <form action={rsvpAction} className="w-full max-w-xl">
      <div className="mt-10">
        <div className="flex items-center gap-2 bg-white p-3 max-w-xl">

          {/* Email input */}
          <div className="relative flex-1">
            <img
              src="/vector7.png"
              alt="email"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 opacity-60"
            />
            <input
              type="email"
              placeholder="Enter your work email to confirm your attendance"
              className="w-full pl-10 pr-4 py-3 text-sm outline-none border border-gray-300 rounded-md"
            />
          </div>

          {/* Button */}
          <button className="px-6 py-3 bg-[#F5AB40] text-white font-semibold rounded-md hover:opacity-90 transition">
            RSVP Now
          </button>
        </div>
      </div>
      </form>

    </div>

    {/* RIGHT IMAGE */}
    <div className="w-full lg:w-1/2 flex justify-center lg:justify-end mr-6">
      <img
        src="/img5.png"
        alt="Insights illustration"
        className="w-full max-w-[420px] sm:max-w-[580px] lg:max-w-[750px] object-contain"
      />
    </div>

  </div>
</section>

  );}
