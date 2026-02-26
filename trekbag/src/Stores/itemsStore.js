import { create } from "zustand";
import { persist } from "zustand/middleware";
import { initialItems } from "../lib/constants";

export const useItemsStore = create(
	persist(
		(set) => ({
			items: initialItems,
			handleRemoveAllItems: () => set({ items: [] }),
			handleResetToInitialItems: () => set({ items: initialItems }),
			handleAddItem: (newItemText) => {
				const newItem = {
					id: Date.now(),
					name: newItemText,
					checked: false,
				};
				set((state) => ({ items: [...state.items, newItem] }));
			},
			handleToggleItem: (id) =>
				set((state) => ({
					items: state.items.map((item) =>
						item.id === id ? { ...item, checked: !item.checked } : item
					),
				})),
			handleDeleteItem: (id) =>
				set((state) => ({
					items: state.items.filter((item) => item.id !== id),
				})),
			handleMarkAllItemsAsComplete: () =>
				set((state) => ({
					items: state.items.map((item) => ({ ...item, checked: true })),
				})),
			handleMarkAllItemsAsIncomplete: () =>
				set((state) => ({
					items: state.items.map((item) => ({ ...item, checked: false })),
				})),
		}),
		{
			name: "items",
			partialize: (state) => ({ items: state.items }),
		}
	)
);
