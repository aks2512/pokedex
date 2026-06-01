import * as yup from 'yup';

export type ICustomerFilterForm = yup.InferType<typeof CustomerFilterSchema>;

export const CustomerFilterSchema = yup.object({
  classification: yup.string().optional(),
});
