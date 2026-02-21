"use client";

import { useState } from "react";

import ArticleCard from "@/components/articleCard";
import useDebounce from "@/hooks/useDebounce";
import {
  useGetNewsDataQuery,
  useGetCategoriesQuery,
  useGetAuthorsQuery,
  useGetLanguagesQuery,
  useGetCountriesQuery,
  useGetDatatypesQuery,
} from "@/redux/features/news/news.api";
import { Search } from "lucide-react";

// temporary mock data kept for offline development or design reference
// real articles are fetched via the API below
export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const debouncedSearch = useDebounce(searchQuery, 500);

  // additional filter states
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [author, setAuthor] = useState("");
  const [language, setLanguage] = useState("");
  const [country, setCountry] = useState("");
  const [category, setCategory] = useState("");
  const [datatype, setDatatype] = useState("");

  const [page, setPage] = useState(1);
  const limit = 12; // number of articles per page

  // fetch dropdown options from the backend
  const { data: categoryOptions } = useGetCategoriesQuery();
  const { data: authorOptions } = useGetAuthorsQuery();
  const { data: languageOptions } = useGetLanguagesQuery();
  const { data: countryOptions } = useGetCountriesQuery();
  const { data: datatypeOptions } = useGetDatatypesQuery();

  // call backend; the service already performs text search, filtering, pagination, etc.
  const { data: allArticles, isLoading: articleLoading } = useGetNewsDataQuery({
    searchTerm: debouncedSearch || undefined,
    page,
    limit,
    startDate: startDate || undefined,
    endDate: endDate || undefined,
    author: author || undefined,
    language: language || undefined,
    country: country || undefined,
    category: category || undefined,
    datatype: datatype || undefined,
  });

  if (articleLoading) {
    return (
      <main className="min-h-screen bg-linear-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <p className="text-xl text-slate-600 font-medium">Loading articles...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-linear-to-br from-slate-50 to-slate-100">
      {/* Header with Search */}
      <div className="  ">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="mb-4">
            <h1 className="text-3xl font-bold text-slate-900 mb-4">News Articles</h1>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search articles by title, content, or source..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setPage(1);
                }}
                className="w-full pl-10 pr-4 py-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-slate-900 placeholder-slate-500"
              />
            </div>
          </div>

          {/* filter form */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700">Start date</label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => {
                  setStartDate(e.target.value);
                  setPage(1);
                }}
                className="mt-1 block w-full border border-slate-300 rounded-md py-2 px-3"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">End date</label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => {
                  setEndDate(e.target.value);
                  setPage(1);
                }}
                className="mt-1 block w-full border border-slate-300 rounded-md py-2 px-3"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Author</label>
              <select
                value={author}
                onChange={(e) => {
                  setAuthor(e.target.value);
                  setPage(1);
                }}
                className="mt-1 block w-full border border-slate-300 rounded-md py-2 px-3"
              >
                <option value="">All</option>
                {Array.isArray(authorOptions) &&
                  authorOptions.map((a) => (
                    <option key={a} value={a}>
                      {a}
                    </option>
                  ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Language</label>
              <select
                value={language}
                onChange={(e) => {
                  setLanguage(e.target.value);
                  setPage(1);
                }}
                className="mt-1 block w-full border border-slate-300 rounded-md py-2 px-3"
              >
                <option value="">All</option>
                {Array.isArray(languageOptions) &&
                  languageOptions.map((l) => (
                    <option key={l} value={l}>
                      {l}
                    </option>
                  ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Country</label>
              <select
                value={country}
                onChange={(e) => {
                  setCountry(e.target.value);
                  setPage(1);
                }}
                className="mt-1 block w-full border border-slate-300 rounded-md py-2 px-3"
              >
                <option value="">All</option>
                {Array.isArray(countryOptions) &&
                  countryOptions.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Category</label>
              <select
                value={category}
                onChange={(e) => {
                  setCategory(e.target.value);
                  setPage(1);
                }}
                className="mt-1 block w-full border border-slate-300 rounded-md py-2 px-3"
              >
                <option value="">All</option>
                {Array.isArray(categoryOptions) &&
                  categoryOptions.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Content type</label>
              <select
                value={datatype}
                onChange={(e) => {
                  setDatatype(e.target.value);
                  setPage(1);
                }}
                className="mt-1 block w-full border border-slate-300 rounded-md py-2 px-3"
              >
                <option value="">All</option>
                {Array.isArray(datatypeOptions) &&
                  datatypeOptions.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}{" "}
              </select>
            </div>
          </div>
          <div className="mt-4">
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setStartDate("");
                setEndDate("");
                setAuthor("");
                setLanguage("");
                setCountry("");
                setCategory("");
                setDatatype("");
                setPage(1);
              }}
              className="px-4 py-2 bg-red-100 text-red-700 rounded"
            >
              Clear filters
            </button>
          </div>
        </div>
      </div>

      {/* Articles Grid */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        {Array.isArray(allArticles?.data) && allArticles.data.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allArticles?.data?.map((article) => (
              <ArticleCard key={article.article_id} article={article} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-16 px-4">
            <p className="text-xl text-slate-600 font-medium mb-2">No articles found</p>
            <p className="text-slate-500">Try adjusting your search query</p>
          </div>
        )}
      </div>

      {/* pagination controls */}
      {allArticles?.meta && allArticles.meta.totalPages && allArticles.meta.totalPages > 1 && (
        <div className="max-w-6xl mx-auto px-4 py-2 flex justify-center items-center space-x-4">
          <button
            className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
            onClick={() => setPage((p) => Math.max(p - 1, 1))}
            disabled={page === 1}
          >
            Previous
          </button>
          <span className="text-sm text-slate-600">
            Page {page} of {allArticles.meta.totalPages}
          </span>
          <button
            className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
            onClick={() => setPage((p) => Math.min(p + 1, allArticles.meta?.totalPages ?? p))}
            disabled={page >= (allArticles.meta?.totalPages ?? page)}
          >
            Next
          </button>
        </div>
      )}

      {/* Results count */}
      <div className="max-w-6xl mx-auto px-4 py-4 text-center text-slate-600">
        <p className="text-sm">
          Showing {Array.isArray(allArticles?.data) ? allArticles.data.length : 0} of{" "}
          {allArticles?.meta?.total ?? (Array.isArray(allArticles?.data) ? allArticles.data.length : 0)} articles
        </p>
      </div>
    </main>
  );
}
