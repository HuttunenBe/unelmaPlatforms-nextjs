
const resultStats = [

    { title: '30 days', description: 'Average time for project flow'},
    { title: '15 years', description: 'We are on the market'},
    { title: '90 PB', description: 'Data server annually'},
    { title: '400 people', description: 'Number of employees ready to create'},
    { title: '3 million', description: 'Total downloads'}
]


export default function TestimonialSection() {
    return (
    
        <section 
        className="w-full flex flex-col items-center py-16 text-white min-h-[33vh]"
        style={{ backgroundColor: '#1d4ed8' }} 
      >
        
       
        <div className="w-full max-w-6xl mx-auto px-4 flex flex-col items-center text-center"> 
          
          <h2 className="text-3xl font-extrabold mb-4">
           1+ million happy users
          </h2>
          
          <p className="text-l font-light mb-8 max-w-3xl">
            Discover mindfulness with millions around the world - with Unelma.
          </p>
  
          <div 
          className="
            w-full grid grid-cols-2 md:grid-cols-5 
            gap-y-8 gap-x-12  /* FIX 2: Increased horizontal gap */
            pt-8 border-t border-blue-400/50
          "
        >

          {resultStats.map((stat, index) => (
            
            <div key={index} className="flex flex-col items-center px-2 h-full"> 
               
              <h6 className="
                  text-xl md:text-2xl font-extrabold text-white mb-3 
              ">
                {stat.title}
              </h6>

              <p className="
                  text-sm font-light opacity-80 uppercase tracking-wider
                  grow">
                {stat.description}
              </p>

            </div>
          ))}
        </div>
          
        </div>
      </section>
    );
  }