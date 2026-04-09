import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:3306/api",
  }),

  tagTypes: ['Course', 'Enrollment'],

  endpoints: (builder) => ({

    // ✅ COURSES
    getCourses: builder.query({
      query: () => "/courses",
      providesTags: ['Course'],
    }),

    createCourse: builder.mutation({
      query: (data) => ({
        url: "/courses",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ['Course'],
    }),

    deleteCourse: builder.mutation({
      query: (id) => ({
        url: `/courses/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ['Course'],
    }),

    // ✅ ENROLLMENTS (FIX)
    getEnrollments: builder.query({
      query: () => "/enrollments",
      providesTags: ['Enrollment'],
    }),

    enrollCourse: builder.mutation({
      query: (courseId) => ({
        url: `/enrollments/${courseId}`,
        method: "POST",
      }),
      invalidatesTags: ['Enrollment'],
    }),

  }),
});

// ✅ EXPORTS
export const {
  useGetCoursesQuery,
  useCreateCourseMutation,
  useDeleteCourseMutation,

  // 🔥 IMPORTANT (FIX)
  useGetEnrollmentsQuery,
  useEnrollCourseMutation,

} = apiSlice;