import { LegalPage } from "@/pages/Privacy";

export default function Terms() {
  return (
    <LegalPage
      title="Terms & Conditions"
      crumb="Terms & Conditions"
      path="/terms"
      intro="The terms that apply when you use this website or engage Digital Broadways for a project."
      sections={[
        { h: "About these terms", p: "By using this website or submitting an enquiry, you agree to these terms. They exist to keep expectations clear and fair on both sides. Project-specific agreements, quotes and statements of work always take priority over this general policy." },
        { h: "Quotes and payment", p: "Every project begins with a written, fixed quote based on the scope we agree together. Work starts only after you approve the quote. Payment terms are stated in each quote. Prices are in Indian Rupees unless agreed otherwise." },
        { h: "Project delivery", p: "Timelines shared before or during a project are good-faith estimates. We commit to clear communication about progress; some delays (for example, waiting on content, access or approvals from your side) are outside our control." },
        { h: "No ranking or results guarantees", p: "We follow established technical and content best practices for SEO and performance. However, search engine positions and business outcomes depend on many factors beyond any developer's control. We do not guarantee specific rankings, traffic volumes or revenue results, and we will never make such a promise." },
        { h: "Demo projects", p: "Projects shown in our portfolio are demonstration work, clearly labelled as such. They illustrate our approach and are not claims of past client engagements." },
        { h: "Intellectual property", p: "Once your project is fully paid, the deliverables we built for you — including design and custom code — are yours to use for your business. We retain the right to reuse general, non-project-specific components and know-how." },
        { h: "Communication and support", p: "Ongoing support and maintenance terms, where purchased, are described in your quote or maintenance agreement. We aim to respond to all enquiries within one business day." },
        { h: "Limitation of liability", p: "To the maximum extent permitted by law, our liability for any claim related to our services is limited to the amount you paid us for the specific service concerned. We are not liable for indirect or consequential losses." },
        { h: "Changes to these terms", p: "We may update these terms from time to time. The current version is always available on this page, and material changes will be reflected in the 'last updated' note." },
      ]}
    />
  );
}
