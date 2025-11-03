
export default function TestimonialSection() {
    return (
    
      <section 
        className="w-full flex flex-col items-center py-16 text-white min-h-[33vh]"
        style={{ backgroundColor: '#1d4ed8' }} 
      >
        
        {/* Centering Wrapper: Max-Width, Centering, Padding */}
        <div className="w-full max-w-6xl mx-auto px-10 flex flex-col items-center text-center">
          
          <h2 className="text-3xl font-extrabold mb-4">
            Trusted by Happy Users Worldwide
          </h2>
          
          <p className="text-xl font-light mb-8 max-w-3xl">
            We focus on building platforms that drive satisfaction, efficiency, and business success.
          </p>
  
          {/* Placeholder for Data/Stats (e.g., a simple layout row) */}
          <div className="flex flex-wrap justify-center gap-8 w-full">
            <p className="text-2xl font-bold opacity-80">500+ Projects</p>
            <p className="text-2xl font-bold opacity-80">98% Satisfaction</p>
            <p className="text-2xl font-bold opacity-80">15 Years Experience</p>
          </div>
          
        </div>
      </section>
    );
  }