import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';

vi.mock('pdf-lib', () => ({
  PDFDocument: {
    load: vi.fn().mockImplementation(async () => ({
      embedFont: vi.fn().mockResolvedValue({
        widthOfTextAtSize: () => 100,
      }),
      getPages: vi.fn().mockReturnValue([{
        getSize: () => ({ width: 600, height: 800 }),
        drawText: vi.fn(),
      }]),
      save: vi.fn().mockResolvedValue(new Uint8Array([1, 2, 3])),
    })),
  },
  StandardFonts: {
    HelveticaBold: 'Helvetica-Bold',
  },
  rgb: vi.fn().mockReturnValue({ r: 0, g: 0, b: 0 }),
}));

describe('App Component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.spyOn(URL, 'createObjectURL').mockImplementation(() => 'mock-url');
  });

  it('renders initial state correctly', () => {
    render(<App />);
    
    expect(screen.getByText('Mobile PDF Signer')).toBeInTheDocument();
    expect(screen.getByText('No PDF uploaded')).toBeInTheDocument();
    expect(screen.getByText('No signed PDF yet')).toBeInTheDocument();
  });

  it('handles invalid file type', async () => {
    const alertMock = vi.fn();
    const originalAlert = window.alert;
    window.alert = alertMock;
    
    const { container } = render(<App />);
    const fileInput = container.querySelector('input[type="file"]') as HTMLInputElement;
    expect(fileInput).toBeTruthy();
    
    const file = new File(['dummy content'], 'test.txt', { type: 'text/plain' });
    
    fireEvent.change(fileInput, {
      target: { files: [file] },
    });
    
    await waitFor(() => {
      expect(alertMock).toHaveBeenCalledWith('Please upload a PDF file.');
    });
    
    window.alert = originalAlert;
  });

  it('handles valid PDF upload', async () => {
    const { container } = render(<App />);
    const fileInput = container.querySelector('input[type="file"]') as HTMLInputElement;
    const file = new File(['dummy pdf content'], 'test.pdf', { type: 'application/pdf' });
    
    if (fileInput) {
      await userEvent.upload(fileInput, file);
    }
    
    expect(screen.queryByText('No PDF uploaded')).not.toBeInTheDocument();
    expect(screen.getByText('Selected:')).toBeInTheDocument();
    expect(screen.getByText('test.pdf')).toBeInTheDocument();
  });

  it('clears the form when clicking clear button', async () => {
    const { container } = render(<App />);
    const fileInput = container.querySelector('input[type="file"]') as HTMLInputElement;
    const file = new File(['dummy pdf content'], 'test.pdf', { type: 'application/pdf' });
    
    if (fileInput) {
      await userEvent.upload(fileInput, file);
    }
    
    const clearButton = screen.getByText('Clear');
    await userEvent.click(clearButton);
    
    expect(screen.getByText('No PDF uploaded')).toBeInTheDocument();
    expect(screen.getByText('No signed PDF yet')).toBeInTheDocument();
    expect(screen.queryByText('Selected:')).not.toBeInTheDocument();
  });
});