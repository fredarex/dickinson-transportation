import type { Metadata } from "next";
import { LongDistancePage } from "@/components/pages";

export const metadata: Metadata = { title: "Long-Distance" };
export default function Page() {
  return <LongDistancePage />;
}
