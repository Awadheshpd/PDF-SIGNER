import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import PreviewPanels from '../../components/PreviewPanels';

describe('PreviewPanels Component', () => {
  it('shows placeholder texts when no URLs provided', () => {
    render(<PreviewPanels originalUrl={null} signedUrl={null} />);
    expect(screen.getByText('No PDF uploaded')).toBeInTheDocument();
    expect(screen.getByText('No signed PDF yet')).toBeInTheDocument();
  });

  it('shows original PDF iframe when URL is provided', () => {
    render(<PreviewPanels originalUrl="test-url" signedUrl={null} />);
    const iframe = screen.getByTitle('original-pdf');
    expect(iframe).toBeInTheDocument();
    expect(iframe).toHaveAttribute('src', 'test-url');
  });

  it('shows signed PDF iframe when URL is provided', () => {
    render(<PreviewPanels originalUrl={null} signedUrl="signed-url" />);
    const iframe = screen.getByTitle('signed-pdf');
    expect(iframe).toBeInTheDocument();
    expect(iframe).toHaveAttribute('src', 'signed-url');
  });

  it('shows both iframes when both URLs are provided', () => {
    render(<PreviewPanels originalUrl="original-url" signedUrl="signed-url" />);
    const originalIframe = screen.getByTitle('original-pdf');
    const signedIframe = screen.getByTitle('signed-pdf');
    
    expect(originalIframe).toHaveAttribute('src', 'original-url');
    expect(signedIframe).toHaveAttribute('src', 'signed-url');
  });
});