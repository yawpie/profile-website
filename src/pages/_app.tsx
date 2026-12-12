import "@/styles/globals.css";
import type { AppProps } from "next/app";
import {
  Plus_Jakarta_Sans,
  Instrument_Serif,
  JetBrains_Mono,
} from "next/font/google";
import { ThemeProvider } from "next-themes";
import Layout from "@/components/Layout";
import PageLoader from "@/components/PageLoader";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <div
        className={`${plusJakarta.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} font-sans`}
      >
        <Layout>
          <PageLoader />
          <Component {...pageProps} />
        </Layout>
      </div>
    </ThemeProvider>
  );
}
