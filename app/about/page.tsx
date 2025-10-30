import Categorization from '@/components/Categorization/BlogCategorization';
import ShowMoreButton from '@/components/ShowMoreButton/ShowMoreButton';

const mockDataShowMore = [
  'frog astronaut',
  'moon frog',
  'rocket frog',
  'planet hopper frog',
  'alien frog',
  'cosmic frog',
  'space jumper frog',
  'star gazer frog',
  'shooting star frog',
  'satellite frog',
  'galaxy explorer frog',
  'ringed planet frog',
  'supernova frog',
  'ufo frog',
  'lunar leap frog',
  'nebula frog',
  'saturn frog',
  'interstellar frog',
  'astro frog',
  'comet frog',
];

export default function About() {
  return (
    <div>
      {' '}
      <p>This is about page</p>
      <ShowMoreButton data={mockDataShowMore} />
    </div>
  );
}
