import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

const bannerText = 'SIMULATED DATA - NOT REAL PATIENT RECORDS - NOT MEDICAL ADVICE';

describe('Hospitel safety banner and navigation', () => {
  beforeEach(() => {
    window.location.hash = '#/';
  });

  it('shows the simulated-data banner on the home page and a workflow page', async () => {
    render(<App />);
    expect(screen.getByRole('status')).toHaveTextContent(bannerText);

    fireEvent.click(screen.getByRole('link', { name: /medical records/i }));
    expect(await screen.findByRole('heading', { name: 'Medical records' })).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent(bannerText);
  });
});
