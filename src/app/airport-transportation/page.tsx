import type { Metadata } from "next";
import { AirportPage } from "@/components/pages";

export const metadata: Metadata = { title: "Airport" };
export default function Page() {
  return <AirportPage />;
}
