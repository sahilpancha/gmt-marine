import * as Yup from "yup";

const isFile = (value: any): value is File => value instanceof File;

// ✅ Validation Schema
export const ProductSchema = Yup.object().shape({
    name: Yup.string().required("Product name is required").min(3, "Too short"),
    description: Yup.string()
        .required("Description is required")
        .min(10, "Description must be at least 10 characters"),
    price: Yup.number()
        .required("Price is required")
        .positive("Price must be greater than 0"),
    primary_image: Yup.string()
        .required("Primary Image Is Required !"),
    secondary_image: Yup.string()
        .required("Secondary Image Is Required !"),
});
