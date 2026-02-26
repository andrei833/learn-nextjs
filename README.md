# Next.js Development Course Repository

This repository documents my learning journey through the
[Professional React and Next.js Course](https://github.com/ByteGrad/Professional-React-and-Next.js-Course?tab=readme-ov-file).

## Projects

### Next.js 15 Projects

#### PetSoft

- a **theoretical** full-stack Next.js app built for practice.
- Includes authentication and modern ecosystem features.

#### EVENTO

- a **conceptual** full-stack events website built as a learning exercise.
- Focused on displaying event data using the Next.js App Router.

## Vite Projects

#### Trekbag

- a modern checklist app for trip-planning.

#### CorpComment

- a sleek public feedback tool.

#### rmtDev

- a stylish job board for remote developer jobs.

## Tools Used

The following tools and libraries were utilized in these projects:

- **Next.js**: A React framework for building server-side rendered and static
  web applications.
- **Prisma**: An ORM (Object-Relational Mapping) tool for database management.
- **Zod**: A TypeScript-first schema declaration and validation library.
- **shadcn**: A modern component library for building user interfaces.

## Purpose

The purpose of this repository is to showcase the projects and skills I
developed while following the course. It serves as a demonstration of my
proficiency in React and Next.js.

## Course Details

- **Course Name**: Professional React and Next.js Course
- **Repository**:
  [ByteGrad/Professional-React-and-Next.js-Course](https://github.com/ByteGrad/Professional-React-and-Next.js-Course?tab=readme-ov-file)

## Usage

Feel free to explore the code and projects in this repository to understand the
concepts and techniques I have learned.

---

## 📘 What I’ve Learned

Below are some of the key concepts I picked up during the course, along with
small code snippets showing where they’re implemented.

### 1. Prop Drilling & State Management

Passing props down is fine for a few layers:

```tsx
function Parent() {
	const [value, setValue] = useState("");
	return <Child value={value} onChange={setValue} />;
}
```

For broader state use context providers or a store
(`stores/feedbackItemsStore.ts`).

### 2. Creating Providers

```tsx
// contexts/FeedbackItemsContextProvider.tsx
import {createContext, useState} from "react";

export const FeedbackItemsContext = createContext(null);

export function FeedbackItemsContextProvider({children}) {
	const [items, setItems] = useState([]);
	return (
		<FeedbackItemsContext.Provider value={{items, setItems}}>
			{children}
		</FeedbackItemsContext.Provider>
	);
}
```

Wrap your app with the provider in `app/layout.tsx` or `main.tsx` and use a
helper hook (`useFeedbackItemsContext`) to access it.

### 3. Custom Hooks

```ts
// hooks/useFeedbackItems.tsx
import {useContext} from "react";
import {FeedbackItemsContext} from "../contexts/FeedbackItemsContextProvider";

export default function useFeedbackItems() {
	return useContext(FeedbackItemsContext);
}
```

Keep reusable logic in `hooks/` to reduce boilerplate.

### 4. Server Actions

```tsx
// app/events/page.tsx (Next 14+)
"use server";
import {prisma} from "@/lib/db";

export async function createEvent(data) {
	return prisma.event.create({data});
}
```

Call from a client component (e.g. form) to run server code and interact with
Prisma.

### 5. Optimistic UI (PetSoft)

```ts
// Updating pet list locally before server confirmation
setPets((prev) => [...prev, newPet]);
try {
	await addPetAction(newPet);
} catch {
	setPets((prev) => prev.filter((p) => p.id !== newPet.id));
}
```

Instant UI feel, roll back on error.

### 6. Simple SEO in Next.js

```tsx
// app/event/page.tsx
export const metadata = {
	title: "Event Details",
	description: "Browse upcoming events",
};

export default function EventPage() {
	return <h1>Event</h1>;
}
```

Use `metadata` or `<Head>` tags to set `<title>`, description and OG tags
dynamically.
