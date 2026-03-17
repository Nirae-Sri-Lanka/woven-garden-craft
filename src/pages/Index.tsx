import Layout from "@/components/layout/Layout";
import Hero from "@/components/home/Hero";
import ProcessPreview from "@/components/home/ProcessPreview";
import Philosophy from "@/components/home/Philosophy";
import GalleryPreview from "@/components/home/GalleryPreview";
import VideoShowcase from "@/components/home/VideoShowcase";
import VideoSection from "@/components/home/VideoSection";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Helmet } from "react-helmet-async";

const Index = () => {
  return (
    <Layout>
      {/* ✅ SEO START */}
      <Helmet>
        <title>Nirae Designs | Natural Dye Clothing & Slow Fashion Sri Lanka</title>

        <meta
          name="description"
          content="Nirae Designs creates sustainable natural dyed clothing in Sri Lanka. Discover slow fashion, handcrafted garments, and eco-friendly textile art."
        />

        <meta name="keywords" content="Nirae Designs, natural dye clothing, slow fashion Sri Lanka, sustainable fashion, eco clothing" />

        <meta name="author" content="Nirae Designs" />

        {/* Open Graph (Facebook, LinkedIn) */}
        <meta property="og:title" content="Nirae Designs | Slow Fashion & Natural Dye Clothing" />
        <meta property="og:description" content="Explore handcrafted, eco-friendly clothing made with natural dyes." />
        <meta property="og:url" content="https://www.niraedesigns.lk/" />
        <meta property="og:type" content="website" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />

        {/* Canonical */}
        <link rel="canonical" href="https://www.niraedesigns.lk/" />

        {/* Structured Data (🔥 VERY IMPORTANT) */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Brand",
            "name": "Nirae Designs",
            "url": "https://www.niraedesigns.lk/",
            "description": "Sustainable natural dye clothing brand from Sri Lanka focused on slow fashion and craftsmanship."
          })}
        </script>
      </Helmet>
      {/* ✅ SEO END */}

      {/* ✅ IMPORTANT: Add real text for Google */}
      <section className="hidden">
        <h1>Nirae Designs – Natural Dye Clothing in Sri Lanka</h1>
        <p>
          Nirae Designs is a sustainable fashion brand specializing in natural dye clothing,
          slow fashion, and handcrafted garments.
        </p>
      </section>

      <Hero />
      <VideoSection />
      <VideoShowcase />
      <ProcessPreview />
      <Philosophy />
      <GalleryPreview />

      {/* CTA Section */}
      <section className="section-padding relative overflow-hidden bg-gradient-to-b from-cream to-cream-dark">
        <div className="absolute inset-0 bg-gradient-to-br from-sage/10 via-transparent to-terracotta/10 -z-10" />
        <div className="absolute top-20 right-20 w-80 h-80 bg-primary/5 rounded-full blur-[80px]" />

        <div className="container-narrow text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="w-16 h-0.5 bg-gradient-to-r from-primary to-ochre mx-auto mb-10" />
            <p className="text-caption text-primary mb-4">Nirae Designs</p>

            <h2 className="heading-section text-foreground mb-6">
              Supporting Slow Fashion
            </h2>

            <p className="text-elegant text-foreground/75 max-w-xl mx-auto mb-4">
              Nirae Designs creates natural dye clothing that respects the planet and
              celebrates craftsmanship through slow fashion.
            </p>

            <p className="text-xl font-display font-medium italic text-primary max-w-lg mx-auto mb-12">
              For orders, custom enquiries, collaborations, or general questions —
              feel free to reach out.
            </p>

            <Button variant="botanical" size="lg" asChild className="shadow-glow">
              <Link to="/contact">Contact Nirae Designs</Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
