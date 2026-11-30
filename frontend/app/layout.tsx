import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
export const metadata:Metadata={title:"Habits Garden | Workspace",description:"A habit and goal tracker with weekly targets, daily completion logs, streaks, milestones, and reflection notes."};
export default function RootLayout({children}:Readonly<{children:ReactNode}>){return <html lang="en"><body>{children}</body></html>}
