import Hero from '@/components/sections/Hero';
import Paper from '@/components/sections/Paper';
import Work from '@/components/sections/Work';
import People from '@/components/sections/People';
import Posts from '@/components/sections/Posts';
import Record from '@/components/sections/Record';
import { PaperProvider } from '@/components/common/PaperProvider';

export default function Home() {
  return (
    <>
      <PaperProvider>
        <Hero />
        <Paper />
      </PaperProvider>
      <Work />
      <People />
      <Posts />
      <Record />
    </>
  );
}
