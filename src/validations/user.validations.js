import * as Yup from "yup";

export const UserSchema = Yup.object().shape({
  name: Yup.string().trim().required("Name is required."),
  email: Yup.string()
    .email("Enter a valid email.")
    .required("Email is required."),
  phone: Yup.string().optional(),
  website: Yup.string().optional(),
  companyName: Yup.string().optional(),
  street: Yup.string().optional(),
  city: Yup.string().optional(),
});
