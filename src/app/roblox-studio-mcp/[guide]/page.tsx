import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navigation from "@/components/Navigation";
import CustomCursor from "@/components/CustomCursor";
import ScrollProgress from "@/components/ScrollProgress";
import GuideArticle from "@/components/bloxbridge/GuideArticle";
import { BLOX_BRIDGE } from "@/lib/bloxBridge";
import { BLOX_GUIDE_LIST, BLOX_GUIDES, guidePath, type BloxGuide } from "@/lib/bloxGuides";
import { SITE_URL } from "@/lib/servicePages";

type GuideParams = { params: Promise<{ guide: string }> };

// Only the guides defined in bloxGuides.ts exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return BLOX_GUIDE_LIST.map((guide) => ({ guide: guide.slug }));
}

function findGuide(slug: string): BloxGuide | undefined {
  return Object.hasOwn(BLOX_GUIDES, slug) ? BLOX_GUIDES[slug as keyof typeof BLOX_GUIDES] : undefined;
}

export async function generateMetadata({ params }: GuideParams): Promise<Metadata> {
  const guide = findGuide((await params).guide);
  if (!guide) return {};
  const path = guidePath(guide);
  return {
    title: { absolute: guide.metaTitle },
    description: guide.metaDescription,
    alternates: { canonical: path },
    openGraph: {
      title: guide.metaTitle,
      description: guide.metaDescription,
      url: `${SITE_URL}${path}`,
      type: "article",
      siteName: "Tufan Studio",
      locale: "en_US",
      publishedTime: guide.published,
      modifiedTime: guide.updated,
      images: [
        {
          url: BLOX_BRIDGE.images.social.src,
          width: BLOX_BRIDGE.images.social.width,
          height: BLOX_BRIDGE.images.social.height,
          alt: BLOX_BRIDGE.images.social.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: guide.metaTitle,
      description: guide.metaDescription,
      images: [BLOX_BRIDGE.images.social.src],
    },
  };
}

function buildJsonLd(guide: BloxGuide) {
  const pageUrl = `${SITE_URL}${guidePath(guide)}`;
  const hubUrl = `${SITE_URL}/${BLOX_BRIDGE.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TechArticle",
        "@id": `${pageUrl}#article`,
        headline: guide.metaTitle,
        description: guide.metaDescription,
        url: pageUrl,
        mainEntityOfPage: pageUrl,
        datePublished: guide.published,
        dateModified: guide.updated,
        inLanguage: "en",
        image: `${SITE_URL}${BLOX_BRIDGE.images.social.src}`,
        author: { "@id": `${SITE_URL}/#organization` },
        publisher: { "@id": `${SITE_URL}/#organization` },
        about: { "@id": `${hubUrl}#software` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Tufan Studio", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Roblox Studio MCP", item: hubUrl },
          { "@type": "ListItem", position: 3, name: guide.cardTitle, item: pageUrl },
        ],
      },
    ],
  };
}

export default async function RobloxStudioMcpGuidePage({ params }: GuideParams) {
  const guide = findGuide((await params).guide);
  if (!guide) notFound();

  return (
    <>
      <CustomCursor />
      <ScrollProgress />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd(guide)).replace(/</g, "\\u003c") }}
      />
      <div className="noise-overlay" />
      <Navigation />
      <main className="scroll-container scroll-container--free">
        <GuideArticle guide={guide} />
      </main>
    </>
  );
}
