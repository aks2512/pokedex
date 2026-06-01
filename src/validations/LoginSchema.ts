import * as yup from 'yup';

export type ILoginForm = yup.InferType<typeof LoginSchema>;

export const LoginSchema = yup.object({
  email: yup
    .string()
    .required('E-mail é obrigatório')
    .email('Insira um e-mail válido'),
  password: yup.string().required('Senha é obrigatória'),
  remember_me: yup.bool().required('Campo obrigatório'),
});

export type IRecoveryForm = yup.InferType<typeof RecoverySchema>;

export const RecoverySchema = yup.object({
  email: yup
    .string()
    .required('E-mail é obrigatório')
    .email('Insira um e-mail válido'),
});

export type IChangeForm = yup.InferType<typeof ChangeSchema>;

export const ChangeSchema = yup.object({
  code: yup.string().required('O código é obrigatório'),
  password: yup
    .string()
    .required('Senha é obrigatória')
    .min(8, 'Use pelo menos 8 caracteres')
    .test(
      'password-validation',
      'Incluir pelo menos 1 letra maiúscula, 1 número e 1 caractere especial, como .-*!@',
      (value: string) => {
        return (
          value?.match(/[A-Z]/) !== null &&
          value?.match(/[0-9]/) !== null &&
          value?.match(/[?=.*}{,.^?~=+\-_*\-+.|@#$%&*!<>]/) !== null
        );
      },
    ),
  confirm_password: yup
    .string()
    .oneOf([yup.ref('password')], 'As senhas devem coincidir')
    .required('Confirmação de senha é obrigatória'),
});

export type IChange2Form = yup.InferType<typeof Change2Schema>;

export const Change2Schema = yup.object({
  password: yup.string().required('Senha é obrigatória'),
  new_password: yup
    .string()
    .required('Nova senha é obrigatória')
    .min(8, 'Use pelo menos 8 caracteres')
    .test(
      'password-validation',
      'Incluir pelo menos 1 letra maiúscula, 1 número e 1 caractere especial, como .-*!@',
      (value: string) => {
        return (
          value?.match(/[A-Z]/) !== null &&
          value?.match(/[0-9]/) !== null &&
          value?.match(/[?=.*}{,.^?~=+\-_*\-+.|@#$%&*!<>]/) !== null
        );
      },
    )
    .notOneOf([yup.ref('password')], 'As senhas devem ser diferentes'),
  confirm_password: yup
    .string()
    .oneOf([yup.ref('new_password')], 'As senhas devem coincidir')
    .required('Confirmação de senha é obrigatória'),
});

export type IChange3Form = yup.InferType<typeof Change3Schema>;

export const Change3Schema = yup.object({
  documentId: yup.string().optional(),
  password: yup
    .string()
    .required('Senha é obrigatória')
    .min(8, 'Use pelo menos 8 caracteres')
    .test(
      'password-validation',
      'Incluir pelo menos 1 letra maiúscula, 1 número e 1 caractere especial, como .-*!@',
      (value: string) => {
        return (
          value?.match(/[A-Z]/) !== null &&
          value?.match(/[0-9]/) !== null &&
          value?.match(/[?=.*}{,.^?~=+\-_*\-+.|@#$%&*!<>]/) !== null
        );
      },
    ),
  confirm_password: yup
    .string()
    .oneOf([yup.ref('password')], 'As senhas devem coincidir')
    .required('Confirmação de senha é obrigatória'),
});
