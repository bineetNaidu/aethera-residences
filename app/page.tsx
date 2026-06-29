// app/page.tsx
import { Typography } from '../components/ui/typography';

export default function Home() {
  return (
    <section className="flex min-h-screen flex-col items-center justify-center px-8 py-24 text-center">
      <div className="space-y-4 mb-8">
        <Typography variant="mono" className="block text-center">
          System Initialization v1.0.0
        </Typography>
        <Typography variant="display" className="block text-aethera-platinum">
          Aethera
        </Typography>
        <Typography variant="h1" className="block text-aethera-gold">
          Residences
        </Typography>
      </div>
      
      <Typography variant="body-large" className="max-w-xl mx-auto block text-aethera-gray-400">
        The design tokens, fluid spacing grids, and performance-tuned motion configurations are active and calibrated.
      </Typography>
    </section>
  );
}