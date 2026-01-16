export default function Featured() {
    return(
    <section className="w-full bg-[linear-gradient(180deg,#1D4DF4_0%,#112D8E_100%)] py-14">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
    
    {/* Heading */}
    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#F5AB40] mb-10">
      Featured Speaker
    </h2>

    {/* Content */}
    <div className="flex flex-col md:flex-row gap-8 items-center md:items-start text-center md:text-left">

  {/* Left: Speaker Image */}
  <div className="w-full md:w-[20%] flex justify-center">
    <img
      src="/img2.jpg"
      alt="Speaker"
      className="w-48 h-48 md:w-72 md:h-60 object-cover rounded-sm"
    />
  </div>

  {/* Right: About Speaker */}
  <div className="w-full md:w-[70%]">
    <h3 className="text-lg sm:text-xl font-semibold text-[#00FFFF]">
      Rob Lauber
    </h3>
    <p className="mt-2 text-base sm:text-lg text-[#FFFFFF] leading-relaxed">
     Rob Lauber is a global workforce and capability-building leader with over 25 years of experience helping organizations prepare leaders and frontline teams for change. Most recently, he served as SVP and Chief Learning Officer at McDonald’s, leading learning and development across 37,000+ restaurants worldwide. His perspective is especially relevant as organizations rethink leadership and capability models in the age of AI.
    </p>
  </div>
 
</div>
  <div className="flex flex-col md:flex-row mt-8 gap-8 items-center md:items-start text-center md:text-left">

  {/* Left: Speaker Image */}
  <div className="w-full md:w-[20%] flex justify-center">
    <img
      src="/img3.png"
      alt="Speaker"
      className="w-48 h-48 md:w-72 md:h-60 rounded-sm object-cover"
    />
  </div>

  {/* Right: About Speaker */}
  <div className="w-full md:w-[70%]">
    <h3 className="text-lg sm:text-xl font-semibold text-[#00FFFF]">
      Krishna Kumar
    </h3>
    <p className="mt-2 text-base sm:text-lg text-[#FFFFFF] leading-relaxed">
     Krishna Kumar is the Founder and CEO of Simplilearn, working closely with enterprises navigating workforce transformation driven by AI and digital change. At the center of the learning and skills ecosystem, he brings a unique perspective on how roles, leadership expectations, and capabilities are evolving across industries. Through direct engagement with enterprise leaders and education partners, he sees what scales, and what doesn’t, in building workforce readiness for the AI era, offering a cross-enterprise view of the priorities shaping workforce strategy today.
    </p>
  </div>
 
</div>
  <div className="flex flex-col md:flex-row mt-8 gap-8 items-center md:items-start text-center md:text-left">

  {/* Left: Speaker Image */}
  <div className="w-full md:w-[20%]  flex justify-center">
    <img
      src="/img4.jpg"
      alt="Speaker"
      className="w-48 h-48 md:w-72 md:h-60 rounded-sm object-cover"
    />
  </div>

  {/* Right: About Speaker */}
  <div className="w-full md:w-[70%]">
    <h3 className="text-lg sm:text-xl font-semibold text-[#00FFFF]">
      Sudipto Mitra
    </h3>
    <p className="mt-2 text-base sm:text-lg text-[#FFFFFF] leading-relaxed">
     Sudipto Mitra is a senior transformation and growth leader with over 20 years of experience helping enterprises navigate large-scale change across technology, operations, and talent. As Chief Revenue Officer at Simplilearn, he works with executive teams to address workforce capability gaps as AI reshapes roles and operating models. He previously held leadership roles at Accenture, IBM Consulting, and WorkFusion.</p>
  </div>
 
</div>
 <div className="w-full mt-8 flex justify-center">
    <img
      src="/Group12.png"
      alt="Speaker"
      
    />
  </div>

  </div>
</section>
    );
}