import { BreadcrumbJsonLd } from "@/components/seo/json-ld";

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://cortex.eco" },
          { name: "About", url: "https://cortex.eco/about" },
        ]}
      />
      {children}
    </>
  );
}
