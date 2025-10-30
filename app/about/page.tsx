import Categorization from '@/components/Categorization/BlogCategorization';
import ShowMoreButton from '@/components/ShowMoreButton/ShowMoreButton';
import { mockDataShowMore } from '@/components/ShowMoreButton/mockDataShowMore';

export default function About() {
  return (
    <div>
      {' '}
      <p>This is about page</p>
      <ShowMoreButton data={mockDataShowMore} />
    </div>
  );
}
