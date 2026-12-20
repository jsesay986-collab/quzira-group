import Script from "next/script";
import QuoziraConnectPresentation from "@/components/QuoziraConnectPresentation";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {children}
      <QuoziraConnectPresentation />
      <Script
        src="https://original-quozira-workspace.vercel.app/connect/widget.js"
        data-widget-id="20d16252-955a-4562-865e-a85051351a0a"
        strategy="afterInteractive"
        defer
      />
    </>
  );
}
