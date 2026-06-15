import { BreadcrumbJsonLd } from "@/components/seo/json-ld";

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://cortex.eco" },
          { name: "Contact", url: "https://cortex.eco/contact" },
        ]}
      />
      {children}
    </>
  );
}
