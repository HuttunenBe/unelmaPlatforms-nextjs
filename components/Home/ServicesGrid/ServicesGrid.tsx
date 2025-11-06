import Link from "next/link";

const services = [
    { 
      title: 'Cyber Security', 
      description: 'Cyber security is fundamental in todays day and age. We provide you with cyber security tools and services with a wide range of Open Web Application Security Project®toolbox that can help you and your company in security-related tasks efficiently and conveniently',
      icon: '/icons/security.svg', 
      href:'/services/cyber-security'
    },
    { 
      title: 'Data Management', 
      description: "Data management is collecting, organizing, protecting, and storing an organization's data so it can be analyzed for business decisions. As organizations create and consume data at unprecedented rates, data management solutions become essential for making sense of the vast data. ",
      icon: '/icons/data.svg',
      href: '/services/data-management'
    },
    { 
      title: 'Data Science', 
      description: 'Our core expertise is in data science and artificial intelligence-using scientific methods and algorithms to extract insights from complex data and apply them across diverse domains.',
      icon: '/icons/science.svg',
      href: '/services/data-science'
    },
    { 
      title: 'Cloud Services', 
      description: 'We are masters of cloud services as we have developed one of the platforms called "Unelma Cloud". Cloud service as the term may refer to a wide range of services delivered on demand to companies and customers over the internet.',
      icon: '/icons/cloud.svg',
       href: '/services/cloud-services'
    },
    { 
      title: 'AI & Machine Learning', 
      description: 'We deliver AI-driven solutions to our clients by providing world-class AI expertise and tooling for computer vision, natural language processing and machine learning. We have previously developed Unelma.',
      icon: '/icons/ai.svg',
       href: '/services/ai-machine-learning'
    },
    { 
      title: 'Web & Mobile Development', 
      description: 'We started our company in 2015 with web and mobile development for small local clients which we believe are critical application areas for computer science. ',
      icon: '/icons/dev.svg',
       href: '/services/web-mobile-development'
    },
  ];
  
  export default function ServicesGrid() {
    return (
      // Uses the standard wrapper: full width, vertical padding, light gray background
      <section 
      className="w-full flex flex-col items-center py-20"
      style={{ backgroundColor: '#dbeafe' }} // Tailwind's blue-100 color code
    >
        <div className="w-full max-w-6xl mx-auto px-10 flex flex-col items-center">
          
          <h2 className="text-4xl font-extrabold text-gray-900 mb-12">
            Discover Our Services
          </h2>
  
          {/* 6-Item Grid Container: 1 column on mobile, 2 on medium, 3 on large screens */}
          <div className="grid grid-cols-3 gap-8">
            
            {services.map((service) => (
              <div 
                key={service.title} 
                className="flex flex-col items-center text-center p-6 border border-gray-200 rounded-lg shadow-lg transition-transform duration-300 hover:shadow-xl hover:-translate-y-1 bg-white"
              >
                {/* Card Image/Icon Placeholder */}

                {/* You'll replace this with an actual Next/Image component for a real icon */}
                <div className="w-16 h-16 mb-4 bg-blue-100 rounded-full flex items-center justify-center">
                  <p className="text-blue-600 font-bold text-xl">I</p>
                </div>

                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {service.title}
                </h3>

                <p className="text-gray-600 mb-6 grow">
                  {service.description}
                </p>
  
                <Link 
                href={service.href}
                className="text-blue-600 font-medium py-2 px-4 border border-blue-600 rounded-lg hover:bg-blue-600 hover:text-white transition-colors duration-300">
                  See Details
                </Link>
              </div>
            ))}
  
          </div>
          
        </div>
      </section>
    );
  }