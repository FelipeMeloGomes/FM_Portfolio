"use client";

import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import { type BookStatus, books } from "@/data/books";
import { BookStatusLabel } from "./book-status-label";

const statusMap = {
  lido: "read",
  lendo: "reading",
  "quero ler": "want",
} as const;

export function Books() {
  const t = useTranslations("books");
  const locale = useLocale() as "pt" | "en";
  const [activeFilter, setActiveFilter] = useState<BookStatus | "all">("all");

  const filteredBooks =
    activeFilter === "all"
      ? books
      : books.filter((book) => book.status === activeFilter);

  const statusLabels = {
    all: t("status.all"),
    lendo: t("status.reading"),
    lido: t("status.read"),
    "quero ler": t("status.wantToRead"),
  } as const;

  return (
    <section id="books" className="section section--line" aria-labelledby="booksTitle">
      <div className="wrap">
        <header className="section__head">
          <h2 className="section__title" id="booksTitle">
            {t("title")}
          </h2>
          <p className="section__lead">{t("subtitle")}</p>
        </header>

        <div className="books__filters" role="group" aria-label={t("filterLabel")}>
          {(["all", "lendo", "lido", "quero ler"] as const).map((filterValue) => (
            <button
              type="button"
              data-testid="book-filter"
              key={filterValue}
              onClick={() => setActiveFilter(filterValue)}
              className={`filter ${activeFilter === filterValue ? "is-active" : ""}`}
            >
              {statusLabels[filterValue]}
            </button>
          ))}
        </div>

        <ul className="books" tabIndex={0} aria-label={t("shelfLabel")}>
          {filteredBooks.map((book) => {
            const bookData = t.raw(`data.${book.id}`) as {
              title: string;
              author: string;
            };
            return (
              <li key={book.id} className="book" data-testid="book-card">
                <div className="book__cover">
                  <Image
                    src={book.cover[locale]}
                    alt={bookData.title}
                    fill
                    sizes="(max-width: 760px) 42vw, 20vw"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = "none";
                    }}
                  />
                </div>
                <h3 className="book__title">{bookData.title}</h3>
                <p className="book__author">{bookData.author}</p>
                <span className="book__status" data-status={statusMap[book.status]}>
                  <BookStatusLabel status={book.status} />
                </span>
              </li>
            );
          })}
        </ul>

        {filteredBooks.length === 0 && (
          <p className="books__empty">{t("noResults")}</p>
        )}
      </div>
    </section>
  );
}
