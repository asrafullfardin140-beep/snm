import { QuoteWizard } from "@/components/quote/QuoteWizard";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Get a Quote",
  description:
    "Tell us about your project in five quick steps. We reply with questions and a budget range.",
  path: "/quote",
});

export default function QuotePage() {
  return (
    <main>
      <QuoteWizard />
    </main>
  );
}
