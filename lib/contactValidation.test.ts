/*import { validateContact } from './contactValidation';
import { ContactFormValues } from '@/types/contact.types';

let contactInput: ContactFormValues;

beforeAll(() => {
  contactInput = {
    name: 'John Wick',
    email: 'john@wick.com',
    message: 'Hello contact form!',
    phone: '1234567',
  };
});

describe('validateContact function', () => {
  // Test name field
  test('should return error if name is missing', () => {
    const input = { ...contactInput, name: '' };
    expect(validateContact(input)).toBe('Name is required.');
  });

  test('should return error if name > 60 characters', () => {
    const input = { ...contactInput, name: 'B'.repeat(61) };
    expect(validateContact(input)).toBe('Name must be under 60 characters.');
  });

  test('should return error if name < 2 characters', () => {
    const input = { ...contactInput, name: 'B' };
    expect(validateContact(input)).toBe('Name must be over 2 characters.');
  });

  // Test email fields
  test('should return error if email < 5 characters', () => {
    const input = { ...contactInput, email: 'bbb' };
    expect(validateContact(input)).toBe('Not valid email address');
  });

  test('should return error if email > 70 characters', () => {
    const input = { ...contactInput, email: 'B'.repeat(65) + '@test.com' };
    expect(validateContact(input)).toBe('Email cannot exceed 70 characters.');
  });

  test('should return error if email format is invalid', () => {
    const input = { ...contactInput, email: 'notAnEmail' };
    expect(validateContact(input)).toBe('Not valid email address');
  });

  // Test phone fields + dropdown

  test('should return null for empty phone', () => {
    const input = { ...contactInput, phone: '' };
    expect(validateContact(input)).toBeNull();
  });

  test('should return error if phone is too short', () => {
    const input = { ...contactInput, phone: '123456' };
    expect(validateContact(input)).toBe(
      'Please enter a valid phone number. Only numbers and + are allowed.',
    );
  });

  test('should return error if phone is too long', () => {
    const input = { ...contactInput, phone: '1234567890123456' };
    expect(validateContact(input)).toBe(
      'Please enter a valid phone number. Only numbers and + are allowed.',
    );
  });

  test('should return error for invalid phone', () => {
    const input = { ...contactInput, phone: '+121212' };
    expect(validateContact(input)).toBe(
      'Please enter a valid phone number. Only numbers and + are allowed.',
    );
  });

  test('should return error for invalid phone', () => {
    const input = { ...contactInput, phone: 'asajsa' };
    expect(validateContact(input)).toBe(
      'Please enter a valid phone number. Only numbers and + are allowed.',
    );
  });

  test('should return null for valid phone', () => {
    expect(validateContact(contactInput)).toBeNull();
  });

  test('should return error if message is missing', () => {
    const input = { ...contactInput, message: '' };
    expect(validateContact(input)).toBe('Message is required.');
  });

  test('should return error if message < 5 characters', () => {
    const input = { ...contactInput, message: 'John' };
    expect(validateContact(input)).toBe(
      'Message must be at least 5 characters.',
    );
  });

  test('should return error if message > 20000 characters', () => {
    const input = { ...contactInput, message: 'G'.repeat(20001) };
    expect(validateContact(input)).toBe(
      'Message cannot exceed 20000 characters.',
    );
  });
  test('should return null for all valid input', () => {
    expect(validateContact(contactInput)).toBeNull();
  });
});

// Ratelimiting
// 1. Returns function when called
// 2. Allows first request
// 3. Block over limit calls
// 4. Errors check

// Frontend form
// 1. Works properly - success message and status
// 2. Honeypot works  + ratelimiting

// validateContact
// 1. Missing fields test all
// 2. All inputs empty or valid
// 3. validate returns right messahe

// Backend form
// 1. Render all fields correctly
// 2. Fields missing
// 3. Dropdown working
// 4. Show error messages - check all
// 5. Homeypot works + ratelimiting
*/