import { render, screen, fireEvent } from '@testing-library/react';
import Toast from './Toast';

describe('Toast', () => {
  test('does not render when show is false', () => {
    render(<Toast show={false} type="success" message="Success!" onClose={() => {}} />);
    expect(screen.queryByText('Success!')).not.toBeInTheDocument();
  });

  test('renders success toast with green-600 background', () => {
    render(<Toast show type="success" message="Success!" onClose={() => {}} />);
    const toast = screen.getByRole('alert');
    expect(toast).toHaveClass('bg-green-600');
    expect(screen.getByText('Success!')).toBeInTheDocument();
  });

  test('renders error toast with red-600 background', () => {
    render(<Toast show type="error" message="Error!" onClose={() => {}} />);
    const toast = screen.getByRole('alert');
    expect(toast).toHaveClass('bg-red-600');
    expect(screen.getByText('Error!')).toBeInTheDocument();
  });

  test('calls onClose when close button is clicked', () => {
    const handleClose = vi.fn();
    render(<Toast show type="success" message="Success!" onClose={handleClose} />);
    fireEvent.click(screen.getByLabelText('Close'));
    expect(handleClose).toHaveBeenCalledTimes(1);
  });

  test('applies correct ARIA roles and attributes', () => {
    render(<Toast show type="success" message="Success!" onClose={() => {}} />);
    const toast = screen.getByRole('alert');
    expect(toast).toHaveAttribute('aria-live', 'assertive');
    expect(screen.getByLabelText('Close')).toHaveAttribute('aria-label', 'Close');
  });
});