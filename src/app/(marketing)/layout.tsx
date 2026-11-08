import { SkipLink } from "@/components/layout/SkipLink";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="bg-ivory-50 text-text relative flex min-h-screen flex-col">
      <SkipLink />
      <Navbar />
      <main id="content" className="flex-1 focus:outline-hidden">
        {children}
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
