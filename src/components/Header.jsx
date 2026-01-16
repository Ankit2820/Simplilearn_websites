import Image from "next/image";

export default function Header() {
  return (
<header className="relative w-full h-[28rem] sm:h-[28rem] md:h-[24rem] lg:h-[28rem] overflow-hidden">
  {/* Background image */}
  <Image
    src="/img1.jpg"
    alt="Header background"
    fill
    priority
    className="object-cover"
  />

  {/* Overlay */}
  <div className="absolute inset-0 bg-black/40" />

  {/* Main content container */}
  <div className="relative z-10 h-full max-w-6xl mx-auto px-6 sm:px-8 md:px-2 flex flex-col justify-start text-white space-y-4 md:space-y-6 lg:space-y-8">

    {/* Logo */}
    <div className="mt-4 sm:mt-6 md:mt-8 lg:mt-10">
      <Image src="/new_logo.png" alt="Logo" width={130} height={60} className="sm:w-28 sm:h-10 md:w-32 md:h-12 lg:w-36 lg:h-14" />
    </div>

    {/* Invite Only + first line */}
    <div className="flex flex-wrap items-center gap-3 sm:gap-4 md:gap-6 mt-2 sm:mt-3 md:mt-4">
      <button className="bg-[#00FFFF] hover:bg-[#00e0e0] text-black font-semibold py-2 px-3 sm:py-2.5 sm:px-5 md:py-3 md:px-6 rounded text-sm sm:text-base md:text-lg">
        Invite-Only
      </button>
      <span className="text-[#00FFFF] text-base sm:text-sm md:text-md lg:text-lg font-medium">
        An executive round table lunch
      </span>
    </div>

    {/* Title / Event Name */}
    <h1 className="leading-snug">
  <span className="block text-[#F5AB40] 
                   text-lg sm:text-xl md:text-2xl lg:text-3xl 
                   font-bold">
    The Skills That Matter Next:
  </span>

  <span className="block text-[#F5AB40]/90 
                   text-base sm:text-lg md:text-xl lg:text-2xl 
                   font-medium mt-1">
    Preparing Your Workforce & Leaders for the AI Era
  </span>
</h1>


    {/* Schedule */}
    <div className="space-y-0.5 sm:space-y-1">

  {/* Schedule */}
  <div className="flex items-center gap-2 sm:gap-2.5">
    <Image
      src="/Vector1.png"
      alt="Schedule"
      width={18}
      height={18}
      className="sm:w-5 sm:h-5"
    />
    <span className="text-base sm:text-lg md:text-xl lg:text-2xl font-medium text-white">
      February 20, 2026
    </span>
  </div>
  <div className="flex items-center gap-2 sm:gap-2.5">
    <Image
      src="/Vector2.png"
      alt="Location"
      width={16}
      height={18}
      className="sm:w-5 sm:h-5"
    />
    <span className="text-base sm:text-lg md:text-xl lg:text-2xl font-medium text-white">
      Chamberlain’s Steak & Fish House, Dallas
    </span>
  </div>

</div>
  </div>
</header>
  );
}

