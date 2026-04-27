import { Suspense } from "react";
import MainApp from "@/components/MainApp";

export default function Home() {
  return (
    <Suspense>
      <MainApp />
    </Suspense>
  );
}
