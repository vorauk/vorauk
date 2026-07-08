import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { ContactTabs } from "@/components/forms/ContactTabs";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with VORA — dedicated enquiry forms for retailers, manufacturers, environmental companies and partnerships.",
};

export default function ContactPage() {
  return (
    <>
      <PageShell
        eyebrow="Contact"
        title="Let's talk about your collection needs"
        subtitle="Choose the enquiry type that best matches you, and a member of the VORA team will be in touch."
      />

      <section className="section-y bg-navy-950">
        <div className="container-section max-w-3xl">
          <ContactTabs />
        </div>
      </section>
    </>
  );
}
