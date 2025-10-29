import { render, screen } from '@testing-library/react';
import SocialmediaLinks from './SocialmediaLinks';

test('renders all social media links', () => {
  render(<SocialmediaLinks />);

  // Check that each link exists by its accessible label
  expect(screen.getByLabelText('Find Unelma on Facebook')).toBeInTheDocument();
  expect(screen.getByLabelText('Find Unelma on Twitter')).toBeInTheDocument();
  expect(screen.getByLabelText('Find Unelma on Linkedin')).toBeInTheDocument();
});
