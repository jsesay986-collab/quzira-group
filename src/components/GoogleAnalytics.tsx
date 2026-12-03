import Script from "next/script";

const measurementId = process.env.NEXT_PUBLIC_GA_ID;

if (measurementId && !/^G-[A-Z0-9]{10}$/.test(measurementId)) {
  throw new Error(
    "NEXT_PUBLIC_GA_ID must be a GA4 measurement ID in the format G-XXXXXXXXXX.",
  );
}

export function GoogleAnalytics() {
  if (!measurementId) {
    return null;
  }

  return (
    <>
      <Script id="google-analytics-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){window.dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('js', new Date());
          gtag('config', '${measurementId}');
        `}
      </Script>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
        strategy="afterInteractive"
      />
    </>
  );
}
