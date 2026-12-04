"use client";

import { useState } from "react";
import { searchRecords } from "../lib/archive";

export default function Home() {
  const [query, setQuery] = useState("");
  const matches = searchRecords(query);
  return (
    <main className="mx-auto max-w-5xl px-6 sm:px-12">
      <header className="flex items-center justify-between">
        <span className="brand">Streamem</span>
        <span className="archive-label">Memory index</span>
      </header>
      <section className="intro">
        <h1>The print archive</h1>
        <p>
          Search decisions, field notes, and milestones from a synthetic print
          workshop.
        </p>
        <label htmlFor="query">Search the archive</label>
        <input
          type="search"
          id="query"
          placeholder="Try “paper” or “atlas”"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </section>
      <section aria-label="Search results">
        <p className="count" role="status">
          {matches.length} {matches.length === 1 ? "record" : "records"}
        </p>
        {matches.map((record) => (
          <article key={record.title}>
            <div className="meta">
              <span>{record.type}</span>
              <time dateTime={record.date}>{record.date}</time>
            </div>
            <h2>{record.title}</h2>
            <p>{record.content}</p>
            <small>
              {record.path} · line {record.line}
            </small>
          </article>
        ))}
        {matches.length === 0 && (
          <p>Try a different word or clear the search field.</p>
        )}
      </section>
    </main>
  );
}
