import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { getCookie } from "../utils/cookies";

function mapTodo(todo) {
  const priorities = ["low", "medium", "high"];
  return {
    id: todo.id,
    title: todo.todo,
    description: todo.completed
      ? "This task is already completed. Keep it pinned to track it easily."
      : "A task imported from the DummyJSON API. Pin it and manage its priority.",
    completed: todo.completed,
    priority: priorities[todo.id % priorities.length],
  };
}

export const tasksApi = createApi({
  reducerPath: "tasksApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://dummyjson.com",
    prepareHeaders: (headers, { getState }) => {
      const token = getState().auth.token || getCookie("taskly-token");
      if (token) headers.set("Authorization", `Bearer ${token}`);
      return headers;
    },
  }),
  tagTypes: ["Tasks"],
  endpoints: (builder) => ({
    getTasks: builder.query({
      query: () => "/todos?limit=30",
      transformResponse: (response) => (response?.todos || []).map(mapTodo),
      providesTags: ["Tasks"],
    }),
  }),
});

export const { useGetTasksQuery } = tasksApi;
