
export default function MissionSection() {
    return (
      <section className="w-full bg-white flex flex-col items-center py-20">
        
        {/* Centering Wrapper: Max-Width, Centering, Padding */}
        <div className="w-full max-w-6xl mx-auto px-10">
          
          {/* Two-Column Grid: Images on LEFT, Text/Button on RIGHT */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
           
            <div className="flex flex-col gap-4 items-start"> 
              
              
              <div className="bg-blue-100 h-32 w-full rounded-lg shadow-xl flex items-center justify-center text-blue-800 text-lg font-bold">
                 IMAGE1
              </div>
              <div className="bg-green-100 h-32 w-full rounded-lg shadow-xl flex items-center justify-center text-green-800 text-lg font-bold">
                  IMAGE2
              </div>
              <div className="bg-purple-100 h-32 w-full rounded-lg shadow-xl flex items-center justify-center text-purple-800 text-lg font-bold">
                  IMAGE3
              </div>
            </div>
            
            {/* 2. Text Content (Right Column on Desktop) */}
            <div className="flex flex-col"> 
              <h2 className="text-3xl font-extrabold text-gray-900 mb-6">
                A Global Platform Development Agency
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                <strong> Unelma Platforms</strong> is a private limited company operating across multiple jurisdictions (Asia, EU, and North America).
              </p>
              <p className="text-lg text-gray-700 leading-relaxed mb-8">
                We are a specialized **software platform development agency** focused on delivering state-of-the-art software intended to develop business-specific platforms and offer expert IT consulting services.
              </p>
  
              {/* Learn More Button - self-start aligns it to the left */}
              <button className="self-start text-blue-600 font-semibold py-3 px-6 border-2 border-blue-600 rounded-lg hover:bg-blue-600 hover:text-white transition-colors duration-300">
                  Learn More
              </button>
            </div>
            
          </div>
          
        </div>
      </section>
    );
  }