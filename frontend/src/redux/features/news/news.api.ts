import { baseApi } from "@/redux/baseApi";
import type { NewsApiResponse, GetNewsParams } from "@/types/news";

export const newsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getNewsData: builder.query<NewsApiResponse, GetNewsParams | void>({
      query: (params) => ({
        url: "/news-data",
        method: "GET",
        params,
      }),
      providesTags: ["News"],
    }),

    fetchNews: builder.mutation({
      query: () => ({
        url: "/news-data/fetch",
        method: "GET",
      }),
      invalidatesTags: ["News"],
    }),

    // helper type for responses coming from the backend wrapper
    // which returns { data: T; ... } so we strip off the wrapper here
    getCategories: builder.query<string[], void>({
      query: () => ({
        url: "/news-data/categories",
        method: "GET",
      }),
      transformResponse: (res: { data: string[] }) => res.data,
      providesTags: ["News"],
    }),

    getAuthors: builder.query<string[], void>({
      query: () => ({
        url: "/news-data/authors",
        method: "GET",
      }),
      transformResponse: (res: { data: string[] }) => res.data,
      providesTags: ["News"],
    }),

    getLanguages: builder.query<string[], void>({
      query: () => ({
        url: "/news-data/languages",
        method: "GET",
      }),
      transformResponse: (res: { data: string[] }) => res.data,
      providesTags: ["News"],
    }),

    getCountries: builder.query<string[], void>({
      query: () => ({
        url: "/news-data/countries",
        method: "GET",
      }),
      transformResponse: (res: { data: string[] }) => res.data,
      providesTags: ["News"],
    }),

    getDatatypes: builder.query<string[], void>({
      query: () => ({
        url: "/news-data/datatypes",
        method: "GET",
      }),
      transformResponse: (res: { data: string[] }) => res.data,
      providesTags: ["News"],
    }),
  }),
});

export const {
  useGetNewsDataQuery,
  useFetchNewsMutation,
  useGetCategoriesQuery,
  useGetAuthorsQuery,
  useGetLanguagesQuery,
  useGetCountriesQuery,
  useGetDatatypesQuery,
} = newsApi;
