import * as Yup from 'yup';

export const ResellerSchema = Yup.object().shape({
    first_name: Yup.string().required("First name is required"),
    last_name: Yup.string().required("Last name is required"),
    email: Yup.string().email("Invalid email").required("Email is required"),
    phone_number: Yup.string().required("Phone number is required"),
    address_line1: Yup.string(),
    address_line2: Yup.string(),
    province: Yup.string(),
    city: Yup.string(),
    zip: Yup.string(),
    // status: Yup.array().of(Yup.string().trim().required('Status is required!')).min(1, 'At least one Status is required'),
    // mobile: Yup.string(),
});

export const AgentSchema = Yup.object().shape({
    first_name: Yup.string().required("First name is required"),
    last_name: Yup.string().required("Last name is required"),
    email: Yup.string().email("Invalid email").required("Email is required"),
    phone_number: Yup.string().required("Phone number is required"),
    address_line1: Yup.string(),
    address_line2: Yup.string(),
    province: Yup.string(),
    city: Yup.string(),
    zip: Yup.string(),
    status: Yup.array().of(Yup.string().trim().required('Status is required!')).min(1, 'At least one Status is required'),
    password: Yup.string()
        .trim()
        .min(6, 'Min 6 characters are required!')
        .required('Password is required!'),

    confirm_password: Yup.string()
        .trim()
        .oneOf([Yup.ref('password')], 'Passwords must match')
        .required('Confirm Password is required!'),
});

export const AgentUpdateSchema = Yup.object().shape({
    first_name: Yup.string().required("First name is required"),
    last_name: Yup.string().required("Last name is required"),
    email: Yup.string().email("Invalid email").required("Email is required"),
    phone_number: Yup.string().required("Phone number is required"),
    address_line1: Yup.string(),
    address_line2: Yup.string(),
    province: Yup.string(),
    city: Yup.string(),
    zip: Yup.string(),
    status: Yup.array().of(Yup.string().trim().required('Status is required!')).min(1, 'At least one Status is required')
});

export const UserSchema = Yup.object().shape({
    first_name: Yup.string().required("First name is required"),
    last_name: Yup.string().required("Last name is required"),
    email: Yup.string().email("Invalid email").required("Email is required"),
    phone_number: Yup.string().required("Phone number is required"),
    password: Yup.string()
        .trim()
        .min(6, 'Min 6 characters are required!')
        .required('Password is required!'),

    confirm_password: Yup.string()
        .trim()
        .oneOf([Yup.ref('password')], 'Passwords must match')
        .required('Confirm Password is required!'),
});

export const UserUpdateSchema = Yup.object().shape({
    first_name: Yup.string().required("First name is required"),
    last_name: Yup.string().required("Last name is required"),
    email: Yup.string().email("Invalid email").required("Email is required"),
    phone_number: Yup.string().required("Phone number is required"),
});
