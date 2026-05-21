import { Hero } from '../components/Hero';
import { FeaturedBrands } from '../components/FeaturedBrands';
import { EditorialShowcase } from '../components/EditorialShowcase';
import { TrendingCollections } from '../components/TrendingCollections';
import { ProductSections } from '../components/ProductSections';
import { CompleteTheLook } from '../components/CompleteTheLook';
import { Testimonials } from '../components/Testimonials';

interface HomeProps {
  onOpenAIChat: () => void;
}

export function Home({ onOpenAIChat }: HomeProps) {
  return (
    <>
      <Hero onOpenAIChat={onOpenAIChat} />
      <FeaturedBrands />
      <EditorialShowcase />
      <TrendingCollections />
      <ProductSections />
      <CompleteTheLook />
      <Testimonials />
    </>
  );
}
