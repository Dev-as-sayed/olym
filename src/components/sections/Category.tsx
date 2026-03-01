// "use client";

// import { useEffect, useRef, useState } from "react";
// import Link from "next/link";
// import { useGetCategoriesQuery } from "@/store/api/categoryApi";
// import { ChevronLeft, ChevronRight } from "lucide-react";
// import { Skeleton } from "../ui/Skeleton ";
// import Button from "../ui/Button";

// interface Category {
//   id: string;
//   name: string;
//   slug: string;
// }

// const Category = () => {
//   const { data = [], isLoading } = useGetCategoriesQuery();
//   const scrollContainerRef = useRef<HTMLDivElement>(null);
//   const [isPaused, setIsPaused] = useState(false);
//   const [canScrollLeft, setCanScrollLeft] = useState(false);
//   const [canScrollRight, setCanScrollRight] = useState(true);

//   // Auto-scroll effect
//   useEffect(() => {
//     const container = scrollContainerRef.current;
//     if (!container || isPaused || data.length === 0) return;

//     const scrollSpeed = 1;
//     const scrollInterval = setInterval(() => {
//       if (
//         container.scrollLeft + container.clientWidth >=
//         container.scrollWidth
//       ) {
//         container.scrollLeft = 0;
//       } else {
//         container.scrollLeft += scrollSpeed;
//       }
//     }, 30);

//     return () => clearInterval(scrollInterval);
//   }, [isPaused, data.length]);

//   // Update scroll button states
//   useEffect(() => {
//     const container = scrollContainerRef.current;
//     if (!container) return;

//     const updateScrollButtons = () => {
//       setCanScrollLeft(container.scrollLeft > 0);
//       setCanScrollRight(
//         container.scrollLeft + container.clientWidth <
//           container.scrollWidth - 1,
//       );
//     };

//     container.addEventListener("scroll", updateScrollButtons);
//     updateScrollButtons();

//     return () => container.removeEventListener("scroll", updateScrollButtons);
//   }, [data.length]);

//   const scroll = (direction: "left" | "right") => {
//     const container = scrollContainerRef.current;
//     if (!container) return;

//     const scrollAmount = 200;
//     container.scrollBy({
//       left: direction === "left" ? -scrollAmount : scrollAmount,
//       behavior: "smooth",
//     });
//   };

//   if (isLoading) {
//     return (
//       <section className="w-full py-8">
//         <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//           <div className="mb-6 flex items-center justify-between">
//             <Skeleton className="h-8 w-40" />
//             <div className="flex gap-2">
//               <Skeleton className="h-9 w-9 rounded-full" />
//               <Skeleton className="h-9 w-9 rounded-full" />
//             </div>
//           </div>
//           <div className="flex gap-4">
//             {[...Array(6)].map((_, i) => (
//               <Skeleton key={i} className="h-12 w-32 shrink-0 rounded-full" />
//             ))}
//           </div>
//         </div>
//       </section>
//     );
//   }

//   if (data.length === 0) {
//     return null;
//   }

//   // Duplicate categories for seamless infinite scroll effect
//   const duplicatedCategories = [...data, ...data, ...data] as Category[];

//   return (
//     <section className="w-full bg-gray-50 py-8">
//       <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//         {/* Header */}
//         <div className="mb-6 flex items-center justify-between">
//           <h2 className="text-xl font-semibold text-blue-500 sm:text-2xl">
//             Shop by Category
//           </h2>
//           <div className="flex gap-2 overflow-x-hidden">
//             <Button
//               variant="outline"
//               size="icon"
//               className="h-9 w-9 rounded-full bg-transparent"
//               onClick={() => scroll("left")}
//               disabled={!canScrollLeft}
//               aria-label="Scroll left"
//             >
//               <ChevronLeft className="h-4 w-4" />
//             </Button>
//             <Button
//               variant="outline"
//               size="icon"
//               className="h-9 w-9 rounded-full bg-transparent"
//               onClick={() => scroll("right")}
//               disabled={!canScrollRight}
//               aria-label="Scroll right"
//             >
//               <ChevronRight className="h-4 w-4" />
//             </Button>
//           </div>
//         </div>

//         {/* Scrolling Categories */}
//         <div
//           ref={scrollContainerRef}
//           className="scrollbar-hide flex gap-4 overflow-x-auto"
//           onMouseEnter={() => setIsPaused(true)}
//           onMouseLeave={() => setIsPaused(false)}
//           onTouchStart={() => setIsPaused(true)}
//           onTouchEnd={() => setIsPaused(false)}
//         >
//           {duplicatedCategories.map((category, index) => (
//             <Link
//               key={`${category.id}-${index}`}
//               href={`/category/${category.slug}`}
//               className="group flex shrink-0 items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 transition-all hover:border-primary hover:bg-primary/5"
//             >
//               <span className="whitespace-nowrap text-sm font-medium text-foreground transition-colors group-hover:text-primary">
//                 {category.name}
//               </span>
//             </Link>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Category;

"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useGetCategoriesQuery } from "@/store/api/categoryApi";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Skeleton } from "../ui/Skeleton ";
import Button from "../ui/Button";

interface Category {
  id: string;
  name: string;
  slug: string;
}

const Category = () => {
  const { data = [], isLoading } = useGetCategoriesQuery();
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  // Auto-scroll effect
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container || isPaused || data.length === 0) return;

    const scrollSpeed = 1;
    const scrollInterval = setInterval(() => {
      if (
        container.scrollLeft + container.clientWidth >=
        container.scrollWidth
      ) {
        container.scrollLeft = 0;
      } else {
        container.scrollLeft += scrollSpeed;
      }
    }, 30);

    return () => clearInterval(scrollInterval);
  }, [isPaused, data.length]);

  // Update scroll button states
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const updateScrollButtons = () => {
      setCanScrollLeft(container.scrollLeft > 0);
      setCanScrollRight(
        container.scrollLeft + container.clientWidth <
          container.scrollWidth - 1,
      );
    };

    container.addEventListener("scroll", updateScrollButtons);
    updateScrollButtons();

    return () => container.removeEventListener("scroll", updateScrollButtons);
  }, [data.length]);

  const scroll = (direction: "left" | "right") => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const scrollAmount = 200;
    container.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  if (isLoading) {
    return (
      <section className="w-full bg-background py-8">
        <div className="container mx-auto">
          <div className="mb-6 flex items-center justify-between">
            <Skeleton className="h-8 w-40" />
            <div className="flex gap-2">
              <Skeleton className="h-9 w-9 rounded-full" />
              <Skeleton className="h-9 w-9 rounded-full" />
            </div>
          </div>
          <div className="flex gap-4">
            {[...Array(6)].map((_, i) => (
              <Skeleton key={i} className="h-12 w-32 shrink-0 rounded-full" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (data.length === 0) {
    return null;
  }

  // Duplicate categories for seamless infinite scroll effect
  const duplicatedCategories = [...data, ...data, ...data] as Category[];

  return (
    <section className="w-full bg-background py-8">
      <div className="container mx-auto">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-semibold text-foreground sm:text-2xl">
            Shop by Category
          </h2>
          <div className="flex gap-2 overflow-x-hidden">
            <Button
              variant="outline"
              size="icon"
              className="h-9 w-9 rounded-full bg-transparent text-foreground hover:bg-neutral-100 dark:hover:bg-neutral-800"
              onClick={() => scroll("left")}
              disabled={!canScrollLeft}
              aria-label="Scroll left"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="h-9 w-9 rounded-full bg-transparent text-foreground hover:bg-neutral-100 dark:hover:bg-neutral-800"
              onClick={() => scroll("right")}
              disabled={!canScrollRight}
              aria-label="Scroll right"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Scrolling Categories */}
        <div
          ref={scrollContainerRef}
          className="scrollbar-hide flex gap-4 overflow-x-auto"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
        >
          {duplicatedCategories.map((category, index) => (
            <Link
              key={`${category.id}-${index}`}
              href={`/category/${category.slug}`}
              className="group flex shrink-0 items-center gap-2 rounded-full border border-card-border bg-card px-5 py-2.5 transition-all hover:border-primary-500 hover:bg-primary-500/5 focus:outline-none focus:ring-2 focus:ring-focus-ring focus:ring-offset-2"
            >
              <span className="whitespace-nowrap text-sm font-medium text-foreground transition-colors group-hover:text-primary-500">
                {category.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Category;
