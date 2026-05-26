import { siteConfig } from '@/shared/config/site';

export function buildPageMetadata({
  title,
  description,
  path,
  ogImage,
  titleAbsolute = false,
  noIndex = false,
}) {
  const url = `${siteConfig.url}${path === '/' ? '' : path}`;
  const image = ogImage || siteConfig.defaultOgImage;
  const fullImage = image.startsWith('http') ? image : `${siteConfig.url}${image}`;
  const socialTitle = titleAbsolute ? title : `${title} | ${siteConfig.name}`;

  return {
    title: titleAbsolute ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: socialTitle,
      description,
      url,
      siteName: siteConfig.name,
      locale: siteConfig.ogLocale,
      type: 'website',
      images: [{ url: fullImage, width: 1200, height: 630 }],
    },
    twitter: {
      card: 'summary_large_image',
      title: socialTitle,
      description,
      images: [fullImage],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
        },
  };
}
