import type { Metadata } from "next";
import SnakeGame from "@/components/SnakeGame";

export const metadata: Metadata = {
  title: "Snake Game - Next.js Interactive Game",
  description: "A modern, interactive Snake game built with Next.js 14, TypeScript, and React. Showcasing responsive design and contemporary web development best practices.",
};

export default function Home() {
  return <SnakeGame />;
}
