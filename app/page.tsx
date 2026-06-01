"use client";
import { useState, useEffect } from "react";

export default function Home() {
  const [topics, setTopics] = useState<any[]>([]);

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch("/api/topics");
        const data = await res.json();
        console.log("Data from API:", data); // Isse browser console (F12) mein dekho
        setTopics(data);
      } catch (error) {
        console.error("Fetch error:", error);
      }
    }
    fetchData();
  }, []);

  return (
    <main className="p-10">
      <h1 className="text-2xl font-bold">Interview Prep Hub</h1>
      {topics.length > 0 ? (
        topics.map((t: any) => (
          <div key={t._id} className="border p-4 my-2">
            <p className="font-bold">{t.topic}</p>
            <p>Status: {t.status}</p>
          </div>
        ))
      ) : (
        <p>No topics found or loading...</p>
      )}
    </main>
  );
}