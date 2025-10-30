import Categorization from '@/components/Categorization/BlogCategorization';
import ShowMoreButton from '@/components/ShowMoreButton/ShowMoreButton';
import { mockDataBlogTypes } from '@/components/Categorization/mockDataBlogTypes';

export default function About() {
  return (
    <div>
      {' '}
      <p>This is about page</p>
      <Categorization blogs={mockDataBlogTypes} />
      {/*<ShowMoreButton data={mockDataBlogTypes} />*/}
    </div>
  );
}
