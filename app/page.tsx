import LoadingSpinner from '@/components/Common/LoadingSpinner/LoadingSpinner';
import { FC } from 'react';

const Home: FC = () => {
  return (
    <main>
      <div style={{ padding: '40px 20px', textAlign: 'center' }}>
        <h1>Welcome to the UNELMA Solutions webpage!</h1>
        <p>here will be some amazing content and other stuff</p>
        <p>and also some space frogs</p>
        <p>and cats, lots of cute cat videos</p>
        <button>Learn More</button>
        <button>Get Started</button>

        {/* change all this nonsense above :)*/}

        <LoadingSpinner
          size="medium"
          color="#FF00FF
      "
        />

        {/* testing the spinner */}
      </div>
    </main>
  );
};

export default Home;
