import Footer from "../components/Footer";
import SEO from "../components/SEO";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen justify-between items-center">
      <SEO 
        title="frostPDF - Free PDF Toolkit" 
        description="Merge, split, compress, convert and manage PDFs for free. The fastest free PDF toolkit online." 
        url="https://frostpdf.com" 
        tool="Home"
      />
      <main className="flex flex-col items-center justify-center flex-1 text-center">
        <h1 className="text-5xl font-bold mb-4">frostPDF</h1>
        <p className="text-lg max-w-xl">
          Your trusted free PDF toolkit — Merge, Split, Compress, Convert and more.
        </p>
        <a 
          href="/merge" 
          className="mt-6 px-6 py-3 bg-white text-blue-700 rounded-xl font-semibold"
        >
          Get Started
        </a>
      </main>
      <Footer />
    </div>
  );
}
