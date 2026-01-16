
import { rsvpAction } from "../app/actions/rsvpAction";

export default function Footer() {
  return (
    <section
      className="relative w-full bg-[url('/img6.png')] bg-cover bg-center py-12 px-4 sm:px-6 lg:px-10"
    >
      <div className="max-w-6xl mx-auto flex flex-col gap-6">

        {/* HEADER */}
        <h2 className="font-satoshi font-black text-md md:text-lg text-white ml-4">
          Space is limited.
        </h2>

        {/* FORM (Server Action) */}
        <form action={rsvpAction} className="w-full max-w-xl">
          <div className="flex items-center gap-3 p-3 rounded-md">

            {/* Email input */}
            <div className="relative flex-1 bg-white rounded-md">
              <img
                src="/vector7.png"
                alt="email"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 opacity-60"
              />
              <input
                type="email"
                name="email"
                required
                placeholder="Enter your work email to confirm your attendance"
                className="w-full pl-10 pr-4 py-3 text-sm outline-none border border-gray-300 rounded-md"
              />
            </div>

            {/* Button */}
            <button
              type="submit"
              className="px-5 py-3 bg-[#F5AB40] text-white font-semibold rounded-md whitespace-nowrap hover:opacity-90 transition"
            >
              RSVP Now
            </button>

          </div>
        </form>

        {/* LOGO + TEXT */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-white w-full">
          <img src="/new_logo.png" alt="Logo" className="w-24 h-auto ml-2" />
          <p className="text-sm sm:text-base max-w-xl sm:text-right">
            © 2009–2025 Simplilearn Solutions. All Rights Reserved
          </p>
        </div>

      </div>
    </section>
  );
}

