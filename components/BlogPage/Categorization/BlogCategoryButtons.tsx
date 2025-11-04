const BlogCategoryButtons = ({
  setType,
}: {
  setType: (category: string | null) => void;
}) => {
  return (
    <section>
      <h2>Browse Blogs by Category</h2>
      <div>
        <button onClick={() => setType('Frog Community')}>
          Frogs Community
        </button>
        <button onClick={() => setType('Internship with Frogs')}>
          Internship with Frogs
        </button>
        <button onClick={() => setType('Ai Frogs')}>Ai Frogs</button>
        <button onClick={() => setType('Ribbity Reviews')}>
          Ribbity Reviews
        </button>
        <button onClick={() => setType(null)}>Show All</button>
      </div>
    </section>
  );
};

export default BlogCategoryButtons;
