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

    getCategories: builder.query<string[], void>({
      query: () => ({
        url: "/news-data/categories",
        method: "GET",
      }),
      providesTags: ["News"],
    }),
  }),
});

export const { useGetNewsDataQuery, useFetchNewsMutation, useGetCategoriesQuery } = newsApi;
