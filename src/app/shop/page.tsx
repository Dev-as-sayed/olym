import { Suspense } from "react";
import ShopPage from "./ShopClient";

export default function page() {
  return (
    <Suspense fallback={<div>Loading shop...</div>}>
      <ShopPage />
    </Suspense>
  );
}
