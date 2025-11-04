// components/home/WorkflowSection.tsx

export default function WorkflowSection() {
    return (
      
      <section className="w-full bg-gray-800 flex flex-col items-center py-20 text-white"
      style={{ backgroundColor: '#dcfce7' }}>
        
        {/* Centering Wrapper: Max-Width, Centering, Padding */}
        <div className="w-full max-w-6xl mx-auto px-10 flex flex-col items-center text-center">
          
          <h2 className="text-4xl font-extrabold mb-12">
            The Way We Work
          </h2>
          
          {/* Placeholder for the Workflow Image/Diagram */}
          <div className="w-full max-w-5xl h-96 bg-gray-700 p-12 border border-gray-600 rounded-lg shadow-2xl flex items-center justify-center">
              <p className="text-2xl font-medium text-gray-400">
                  [WORKFLOW DIAGRAM PLACEHOLDER]
              </p>
          </div>
          
          <p className="mt-8 text-lg font-light max-w-3xl text-gray-300">
              Our agile, transparent process ensures predictable delivery and client involvement at every stage, from concept to launch.
          </p>
          
        </div>
      </section>
    );
  }