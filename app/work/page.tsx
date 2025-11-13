//This is just a mock page to display something for the buttons in the slider !! can be removed or edited freely! -Jay

import Image from "next/image";

const WorkPage = () => {
  return (
    <main className="min-h-screen pt-12 flex flex-col items-center">
      <h1 className="text-4xl font-bold">Get to Work!</h1>
      <p className="mt-4 text-gray-600">This section is for motivation and career opportunities.</p>
      <div className="mt-8">
        <Image
          src="/comedy/backToWork.jpg" 
          alt="Motivational frog telling colleagues to get back to work"
          width={400} 
          height={300} 
          className="rounded-lg shadow-xl w-full max-w-sm h-auto" 
          priority 
        />
      </div>
    </main>
  );
};

export default WorkPage;