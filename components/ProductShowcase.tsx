import { ImageWithFallback } from "./figma/ImageWithFallback";

export function ProductShowcase() {
  return (
    <section className="relative w-full min-h-screen bg-black text-white flex items-center justify-center px-4 py-12 md:py-16 lg:py-20">
      {/* Background gradient effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/20 via-black to-black" />
      
      <div className="relative w-full max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left side - Text content */}
          <div className="space-y-6 md:space-y-8 text-center lg:text-left order-2 lg:order-1">
            <div className="space-y-4">
              <p className="text-emerald-400 text-sm md:text-base tracking-widest uppercase">
                Deal of the Day
              </p>
              <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-tight">
                Our Newest
                <br />
                <span className="text-emerald-400">Smart Watch</span>
              </h1>
            </div>

            <p className="text-gray-400 text-sm md:text-base lg:text-lg max-w-xl mx-auto lg:mx-0">
              Experience the future on your wrist. Advanced health tracking, seamless connectivity, and stunning design in one powerful device.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
              <button className="bg-emerald-500 hover:bg-emerald-600 text-black px-8 py-4 rounded-xl transition-colors">
                Shop Now
              </button>
              <button className="border-2 border-white hover:bg-white hover:text-black text-white px-8 py-4 rounded-xl transition-colors">
                Learn More
              </button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-3 gap-4 md:gap-8 pt-8 max-w-lg mx-auto lg:mx-0">
              <div className="text-center lg:text-left">
                <div className="text-2xl md:text-3xl lg:text-4xl mb-1">48h</div>
                <p className="text-xs md:text-sm text-gray-400">Battery Life</p>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-2xl md:text-3xl lg:text-4xl mb-1">5ATM</div>
                <p className="text-xs md:text-sm text-gray-400">Water Resist</p>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-2xl md:text-3xl lg:text-4xl mb-1">GPS</div>
                <p className="text-xs md:text-sm text-gray-400">Built-in</p>
              </div>
            </div>
          </div>

          {/* Right side - Product image */}
          <div className="relative flex items-center justify-center order-1 lg:order-2">
            <div className="relative w-full max-w-[500px]">
              {/* Glow effect behind watch */}
              <div className="absolute inset-0 bg-emerald-500/30 blur-[100px] rounded-full" />
              
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1663115598405-032c522655db?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcHBsZSUyMHdhdGNoJTIwZ3JlZW4lMjBkaXNwbGF5fGVufDF8fHx8MTc2MDY4NzYwMHww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Smart Watch with green display"
                className="relative w-full h-auto object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
