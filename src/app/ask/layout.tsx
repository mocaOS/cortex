import { BreadcrumbJsonLd } from "@/components/seo/json-ld";

export default function AskLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://cortex.eco" },
          { name: "Ask Cortex", url: "https://cortex.eco/ask" },
        ]}
      />
      {children}
    </>
  );
}
