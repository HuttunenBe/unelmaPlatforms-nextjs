import { render, screen, fireEvent } from '@testing-library/react';
import ContactForm from './ContactForm';

test('submit button changes to "Submitting..." when clicked', () => {
  render(<ContactForm />);

  const button = screen.getByText('Send message');
  fireEvent.click(button);

  // The button text should now change
  expect(screen.getByText('Submitting...')).toBeInTheDocument();
});
