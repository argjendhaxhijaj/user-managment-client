import { View } from "react-native";
import { Button } from "react-native-paper";
import { Formik } from "formik";
import FormTextInput from "../../../components/form/FormTextInput";
import { UserSchema } from "../../../validations/user.validations";

const buildInitialValues = (initialUser) => ({
  name: initialUser?.name || "",
  email: initialUser?.email || "",
  phone: initialUser?.phone || "",
  website: initialUser?.website || "",
  companyName: initialUser?.company?.name || "",
  street: initialUser?.address?.street || "",
  city: initialUser?.address?.city || "",
});

const UserForm = ({ initialUser, onSubmit, submitLabel = "Save" }) => {
  return (
    <Formik
      initialValues={buildInitialValues(initialUser)}
      validationSchema={UserSchema}
      onSubmit={(values, { resetForm }) => {
        const payload = {
          ...initialUser,
          name: values.name,
          email: values.email,
          phone: values.phone || "",
          website: values.website || "",
          company: { ...(initialUser?.company || {}), name: values.companyName || "" },
          address: { ...(initialUser?.address || {}), street: values.street || "", city: values.city || "" },
        };
        onSubmit(payload, { resetForm });
      }}
    >
      {({ handleChange, handleBlur, handleSubmit, values, errors, touched, isValid, dirty }) => (
        <View>
          <FormTextInput
            label="Name"
            value={values.name}
            onChangeText={handleChange("name")}
            onBlur={handleBlur("name")}
            error={touched.name && !!errors.name}
            helperText={errors.name}
          />
          <FormTextInput
            label="Email"
            value={values.email}
            onChangeText={handleChange("email")}
            onBlur={handleBlur("email")}
            keyboardType="email-address"
            autoCapitalize="none"
            error={touched.email && !!errors.email}
            helperText={errors.email}
          />
          <FormTextInput
            label="Phone (optional)"
            value={values.phone}
            onChangeText={handleChange("phone")}
            onBlur={handleBlur("phone")}
            keyboardType="phone-pad"
          />
          <FormTextInput
            label="Website (optional)"
            value={values.website}
            onChangeText={handleChange("website")}
            onBlur={handleBlur("website")}
            autoCapitalize="none"
          />
          <FormTextInput
            label="Company Name (optional)"
            value={values.companyName}
            onChangeText={handleChange("companyName")}
            onBlur={handleBlur("companyName")}
          />
          <FormTextInput
            label="Street (optional)"
            value={values.street}
            onChangeText={handleChange("street")}
            onBlur={handleBlur("street")}
          />
          <FormTextInput
            label="City (optional)"
            value={values.city}
            onChangeText={handleChange("city")}
            onBlur={handleBlur("city")}
          />

          <Button mode="contained" onPress={handleSubmit} disabled={!isValid || !dirty}>
            {submitLabel}
          </Button>
        </View>
      )}
    </Formik>
  );
};

export default UserForm;