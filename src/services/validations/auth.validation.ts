
import * as yup from 'yup'

export const loginSchema = yup.object({
    email: yup.string().required("email is required").email("Invalid email"),
    password: yup.string().required("password is required").min(6, "must be 6"),
  });

export const registerSchema = yup.object({
    name: yup.string().required("name is required"),
    email: yup.string().required("email is required").email("Invalid email"),
    password: yup.string().required("password is required").min(6, "must be 6"),
  });
