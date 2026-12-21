import type { Metadata } from "next";
import "./esmee.css";
import { DetailLevelProvider } from "@/components/esmee/DetailLevelContext";
import { EsmeeShell } from "@/components/esmee/EsmeeShell";

export const metadata: Metadata = {
  title: "Raja Ampat & Azië 2027 — Privé-overzicht",
  description: "Privé reisoverzicht voor Jesse en Esmee.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default function EsmeeLayout({ children }: { children: React.ReactNode }) {
  return (
    <DetailLevelProvider>
      <EsmeeShell>{children}</EsmeeShell>
    </DetailLevelProvider>
  );
}
