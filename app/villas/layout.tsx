import type { Metadata } from "next";
export const metadata: Metadata = {
  title: { default: "Stays in Santa Teresa & Malpaís", template: "%s · Koora" },
  description:
    "Villas, treehouses and family homes in Santa Teresa and Malpaís, Costa Rica. Choose your dates, see which homes are free and send a booking request.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
