import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { immer } from "zustand/middleware/immer";

type ProductFilterState = {
  category: string[];
  type: string[];
};

type ProductFilterActions = {
  setFilters: (category: string[], type: string[]) => void;
  clearFilters: () => void;
};

const productFilterInitialState: ProductFilterState = {
  category: [],
  type: [],
};

export const useProductFilterStore = create<ProductFilterState & ProductFilterActions>(
  (set) => ({
    ...productFilterInitialState,
    setFilters: (category, type) =>
      set({
        category,
        type,
      }),
    clearFilters: () => set(productFilterInitialState),
  }),
);

// with session storage
// export const useProductFilterStore = create<ProductFilterState & ProductFilterActions>()(
//   persist(
//     immer((set) => ({
//       ...productFilterInitialState,
//       setFilters: (category, type) =>
//         set({
//           category,
//           type,
//         }),
//       clearFilters: () => set(productFilterInitialState),
//     })),
//     {
//       name: "product-filters",
//       storage: createJSONStorage(() => sessionStorage),
//     },
//   ),
// );
