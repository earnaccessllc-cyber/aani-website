import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import LineDetail from "@/components/collection/LineDetail";
import { useCollectionLines } from "@/lib/useCollectionLines";
import { PREORDER, SHIP_DATE_ISO, productPhotos } from "@/lib/collectionData";
import PageNotFound from "@/lib/PageNotFound";
import SEO, { SITE_URL, canonicalUrl } from "@/components/SEO";

// Google needs absolute image URLs; catalog photos are site-relative paths.
const absoluteUrl = (src) => (src.startsWith("/") ? `${SITE_URL}${src}` : src);

// Keep in sync with RETURN_DAYS in src/pages/Returns.jsx and the return policy in Google Merchant Center.
const RETURN_DAYS = 14;

// One indexable URL per style + colorway: /collection/:lineId/:colorwayId.
export default function Product() {
  const { lineId, colorwayId } = useParams();
  const navigate = useNavigate();
  const lines = useCollectionLines();
  const line = lines.find((l) => l.id === lineId);
  const colorway = line?.colorways.find((c) => c.id === colorwayId);

  if (!line || !colorway) return <PageNotFound />;

  const path = `/collection/${line.id}/${colorway.id}`;
  const title = `${line.name} in ${colorway.label}`;
  const description = `${line.name} in ${colorway.label} — ${line.material}. ${line.description}`.slice(0, 300);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: title,
      description: `${line.description} ${line.details.join(". ")}.`,
      image: productPhotos(line, colorway).map((photo) => ({
        "@type": "ImageObject",
        contentUrl: absoluteUrl(photo.src),
        url: absoluteUrl(photo.src),
        caption: photo.alt,
      })),
      sku: `${line.id}-${colorway.id}`,
      color: colorway.label,
      material: "Leather",
      category: line.subtitle,
      brand: { "@type": "Brand", name: "AANI Métier" },
      url: canonicalUrl(path),
      offers: {
        "@type": "Offer",
        url: canonicalUrl(path),
        priceCurrency: "USD",
        price: line.price,
        availability: colorway.soldOut
          ? "https://schema.org/OutOfStock"
          : PREORDER
            ? "https://schema.org/PreOrder"
            : "https://schema.org/InStock",
        ...(PREORDER && !colorway.soldOut ? { availabilityStarts: SHIP_DATE_ISO } : {}),
        itemCondition: "https://schema.org/NewCondition",
        hasMerchantReturnPolicy: {
          "@type": "MerchantReturnPolicy",
          applicableCountry: "US",
          returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
          merchantReturnDays: RETURN_DAYS,
          returnMethod: "https://schema.org/ReturnByMail",
          returnFees: "https://schema.org/ReturnFeesCustomerResponsibility",
        },
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Collection", item: canonicalUrl("/collection") },
        { "@type": "ListItem", position: 3, name: title, item: canonicalUrl(path) },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <SEO title={title} description={description} path={path} image={absoluteUrl(colorway.front)} jsonLd={jsonLd} />
      <Navbar />
      <LineDetail
        key={line.id}
        line={line}
        initialColorwayId={colorway.id}
        onBack={() => navigate("/collection")}
        onColorwayChange={(cw) => navigate(`/collection/${line.id}/${cw.id}`, { replace: true })}
      />
      <Footer />
    </div>
  );
}
