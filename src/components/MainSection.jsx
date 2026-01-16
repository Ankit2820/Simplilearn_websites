import { rsvpAction } from "../app/actions/rsvpAction";
export default function MainSection() {
  return (
    <section className="w-full bg-white py-6 px-4 sm:px-6 lg:px-12">
      <div className="max-w-7xl mx-auto items-center">
        {/* RSVP FORM */}
        <form action={rsvpAction} className="w-full max-w-xl">
        <div className="mt-2">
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
            <button className="px-4 py-2 bg-[#F5AB40] text-white font-semibold rounded-md hover:opacity-90 transition">
              RSVP Now
            </button>
          </div>
        </div>
        </form>
        <p className="
            mt-6
            font-satoshi font-medium
            text-base
            sm:text-md
            md:text-md
            lg:text-xl
            leading-6
            sm:leading-7
            md:leading-8
            lg:leading-2xl
            text-gray-900  
          ">
          AI is accelerating change across every operational layer. Roles are shifting. Leadership models are collapsing and reforming. Frontline and mid-level managers will soon lead teams of people and intelligent agents.</p>
        <p
          className="
            mt-4
            font-satoshi font-medium
            text-base
            sm:text-md
            md:text-md
            lg:text-xl
            leading-6
            sm:leading-7
            md:leading-8
            lg:leading-2xl
            text-gray-900  
          ">
        But even the most advanced enterprises are asking the same question.</p>
        <div className="flex items-center justify-center text-center mt-4 mb-6 font-satoshi
           font-black
           text-[16px]
           sm:text-[18px]
           md:text-[18px]
           lg:text-[22px]
           leading-[1]
           tracking-normal
           text-center
            ">
          Which capabilities will matter most, and how do we build them at scale?</div>
        <p
          className="
            font-satoshi font-medium
            text-base
            sm:text-md
            md:text-md
            lg:text-xl
            leading-6
            sm:leading-7
            md:leading-8
            lg:leading-2xl
            text-gray-900  
          ">
        This invite-only roundtable gathers CHROs, CLOs, and enterprise workforce leaders for a candid, senior-level discussion on what’s coming next.</p>
      </div>
    </section>
  )
}