import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import { OfferCTA } from "@/components/OfferCTA";
import { articles, readTime, type ArticleBlock } from "@/data/articles";
import { normalizePath } from "@/utils/routePath";
import NotFound from "./NotFound";

const LINK =
  "font-semibold text-blue-700 underline underline-offset-2 dark:text-blue-300 theme-green:text-green-700 theme-green:dark:text-green-300";
const BODY = "leading-relaxed text-slate-700 dark:text-slate-300";
const HEADING = "font-plex font-bold tracking-tight text-slate-900 dark:text-white";
const BORDER = "border-slate-200 dark:border-slate-700";

/** Turns `backticked` parts of a sentence into inline code. */
const inline = (text: string) =>
  text.split("`").map((part, index) =>
    index % 2 ? (
      <code key={index} className="break-words rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[0.85em] text-slate-900 dark:bg-slate-800 dark:text-slate-100">
        {part}
      </code>
    ) : (
      part
    ),
  );

const Block: React.FC<{ block: ArticleBlock }> = ({ block }) => {
  switch (block.type) {
    case "h2":
      return <h2 className={`${HEADING} mt-12 text-2xl md:text-3xl`}>{block.text}</h2>;
    case "h3":
      return <h3 className={`${HEADING} mt-8 text-lg md:text-xl`}>{block.text}</h3>;
    case "p":
      return <p className={`mt-4 ${BODY}`}>{inline(block.text)}</p>;
    case "ul":
    case "ol": {
      const List = block.type;
      return (
        <List className={`mt-4 space-y-2 pl-6 ${block.type === "ul" ? "list-disc" : "list-decimal"} ${BODY}`}>
          {block.items.map((item) => (
            <li key={item}>{inline(item)}</li>
          ))}
        </List>
      );
    }
    case "code":
      return (
        <pre tabIndex={0} className="mt-4 overflow-x-auto rounded-xl bg-slate-900 p-4 font-mono text-[13px] leading-relaxed text-slate-100 dark:border dark:border-slate-700">
          <code>{block.code}</code>
        </pre>
      );
    case "table":
      return (
        <div tabIndex={0} className={`mt-4 overflow-x-auto rounded-xl border ${BORDER}`}>
          <table className="w-full min-w-[36rem] text-left text-sm">
            <thead className="bg-slate-100 dark:bg-slate-800">
              <tr>
                {block.head.map((cell) => (
                  <th key={cell} scope="col" className="px-4 py-3 font-semibold text-slate-900 dark:text-white">
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row[0]} className={`border-t align-top ${BORDER}`}>
                  {row.map((cell, index) => (
                    <td key={index} className={`px-4 py-3 ${BODY}`}>
                      {inline(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "image":
      return (
        <figure className="mt-5">
          {/* Opens the picture itself, as screenshot text is small on a phone. */}
          <a href={block.src} target="_blank" rel="noopener noreferrer">
            <img
              src={block.src}
              alt={block.alt}
              width={block.width}
              height={block.height}
              loading="lazy"
              className={`h-auto w-full rounded-xl border bg-white ${BORDER}`}
            />
          </a>
          <figcaption className="mt-2 text-sm text-muted-foreground">{block.caption} Select to enlarge.</figcaption>
        </figure>
      );
    case "links":
      return (
        <ul className={`mt-4 list-disc space-y-2 pl-6 ${BODY}`}>
          {block.items.map((item) => (
            <li key={item.href}>
              <a href={item.href} target="_blank" rel="noopener noreferrer" className={LINK}>
                {item.label}
              </a>
              : {item.note}
            </li>
          ))}
        </ul>
      );
  }
};

const Article: React.FC = () => {
  const slug = normalizePath(useLocation().pathname).split("/").pop();
  const article = articles.find((a) => a.slug === slug);
  if (!article) return <NotFound />;

  const title = `${article.title} | Elanchezhiyan P`;

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={article.summary} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={article.summary} />
        <meta property="og:type" content="article" />
        <link rel="canonical" href={`https://codebyelan.in/blog/${article.slug}/`} />
      </Helmet>

      <article className="mx-auto max-w-3xl px-1 py-6 md:py-12">
        <Link to="/blog/" className={`inline-flex min-h-11 items-center gap-2 text-sm ${LINK} no-underline hover:underline`}>
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          All articles
        </Link>
        <h1 className={`${HEADING} mt-3 text-3xl text-balance md:text-4xl`}>{article.title}</h1>
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
          <span>Elanchezhiyan P</span>
          <span className="flex items-center gap-1">
            <Calendar className="h-4 w-4" aria-hidden="true" />
            <time dateTime={article.date}>
              {new Date(article.date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" })}
            </time>
          </span>
          <span className="flex items-center gap-1">
            <Clock className="h-4 w-4" aria-hidden="true" />
            {readTime(article)}
          </span>
        </div>

        {/* Decorative, so it has no alternative text. */}
        <img src={article.image} alt="" width={1600} height={897} className="mt-6 h-auto w-full rounded-2xl" />

        {article.blocks.map((block, index) => (
          <Block key={index} block={block} />
        ))}

        <div className="mt-12">
          <OfferCTA title={article.title} tags={article.tags} />
        </div>
      </article>
    </>
  );
};

export default Article;
