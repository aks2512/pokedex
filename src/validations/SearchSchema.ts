import * as yup from 'yup';

export type ISearchForm = yup.InferType<typeof SearchSchema>;

export const SearchSchema = yup.object({
  search: yup.string().optional(),
});
