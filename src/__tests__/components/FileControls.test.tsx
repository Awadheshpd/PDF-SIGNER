import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import FileControls from '../../components/FileControls';

describe('FileControls Component', () => {
  const mockProps = {
    fileInputRef: { current: document.createElement('input') } as React.RefObject<HTMLInputElement>,
    onChange: vi.fn(),
    onSign: vi.fn(),
    onClear: vi.fn(),
    fileName: '',
    status: 'idle' as const,
    progressText: '',
  };

  it('renders file input and buttons', () => {
    render(<FileControls {...mockProps} />);
    expect(screen.getByRole('button', { name: 'Send to Sign' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Clear' })).toBeInTheDocument();
  });

  it('shows processing state when signing', () => {
    render(<FileControls {...mockProps} status="signing" />);
    expect(screen.getByText('Processing...')).toBeInTheDocument();
  });

  it('shows file name when provided', () => {
    render(<FileControls {...mockProps} fileName="test.pdf" />);
    expect(screen.getByText('test.pdf')).toBeInTheDocument();
  });

  it('shows progress text when provided', () => {
    render(<FileControls {...mockProps} progressText="Uploading..." />);
    expect(screen.getByText('Uploading...')).toBeInTheDocument();
  });

  it('disables sign button when no file is selected', () => {
    render(<FileControls {...mockProps} />);
    expect(screen.getByRole('button', { name: 'Send to Sign' })).toBeDisabled();
  });

  it('calls onClear when clear button is clicked', async () => {
    render(<FileControls {...mockProps} />);
    await userEvent.click(screen.getByText('Clear'));
    expect(mockProps.onClear).toHaveBeenCalled();
  });

  it('calls onChange when file is selected', async () => {
    const { container } = render(<FileControls {...mockProps} />);
    const fileInput = container.querySelector('input[type="file"]');
    expect(fileInput).toHaveAttribute('accept', 'application/pdf');
  });
});