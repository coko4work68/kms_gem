import { z } from "zod";

export const categorySchema = z.object({
  name: z.string().min(1, "Name is required"),
  type: z.string().min(1, "Type is required"),
  icon: z.string().optional(),
});

export const postSchema = z.object({
  categoryId: z.string().min(1, "Category ID is required"),
  title: z.string().min(1, "Title is required"),
  content: z.string().min(1, "Content is required"),
  locationLat: z.number().optional().nullable(),
  locationLng: z.number().optional().nullable(),
});

export const postImageSchema = z.object({
  postId: z.string().min(1, "Post ID is required"),
  imagePath: z.string().url("Must be a valid URL").or(z.string()),
  caption: z.string().optional(),
});

export const postLinkSchema = z.object({
  postId: z.string().min(1, "Post ID is required"),
  url: z.string().url("Must be a valid URL"),
  label: z.string().min(1, "Label is required"),
});

export const scheduleSchema = z.object({
  postId: z.string().min(1, "Post ID is required"),
  dateTime: z.coerce.date(),
  description: z.string().min(1, "Description is required"),
  type: z.string().optional(),
});
