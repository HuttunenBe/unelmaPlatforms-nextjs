//This is just a mock page to display something for the buttons in the slider !! can be removed or edited freely! -Jay

import Image from "next/image";

const WorkPage = () => {
  return (
    <main className="min-h-screen pt-20 flex flex-col items-center justify-center">
      <h1 className="text-4xl font-bold">Get to Work!</h1>
      <p className="mt-4 text-gray-600">This section is for motivation and career opportunities.</p>
      <div className="mt-8">
        <Image
          src="/comedy/backToWork.jpg" // ⬅️ Use the path relative to the 'public' directory
          alt="Motivational frog telling colleagues to get back to work"
          width={400} // ⬅️ Set the desired width in pixels
          height={300} // ⬅️ Set the desired height in pixels (must be included)
          className="rounded-lg shadow-xl w-full max-w-sm h-auto" // ⬅️ Optional styling
          priority // ⬅️ Helps load the image quickly since it's above the fold
        />
      </div>
    </main>
  );
};

export default WorkPage;