"use client";
import { Select, SelectItem } from '@heroui/select'
import _ from 'lodash';
import { FieldProps } from "formik";

interface ISelectOption {
    title: string;
    value: string;
}

type LabelPlacement = "outside" | "outside-left" | "inside";
type Variants = "flat" | "bordered" | "underlined" | "faded";
type Sizes = "sm" | "md" | "lg";

interface CustomSelectProps extends FieldProps {
    options?: ISelectOption[];
    label?: string;
    defaultOption?: any;
    value?: any;
    variant?: Variants;
    onChange?: (value: any) => void;
    labelPlacement?: LabelPlacement;
    className?: string;
    placeholder?: string;
    multiple?: boolean;
    isRequired: boolean;
    size?: Sizes;
    width?: Sizes;
}

const CustomSelect: React.FC<CustomSelectProps> = ({
    field: { ...fields },
    form: { touched, errors },
    ...props
}) => {
    const { width, size, value, label, onChange, multiple, variant, labelPlacement, placeholder, options, defaultOption, className, isRequired, ...rest } = props;
    const error = Boolean(_.get(touched, fields.name) && _.get(errors, fields.name));

    return (
        <div>
            <Select
                {...fields}
                {...rest}
                label={
                    <>
                        {label}
                        {isRequired && <span className="text-red-500"> *</span>}
                    </>
                }
                size={size || 'md'}
                defaultSelectedKeys={value}
                selectedKeys={value || []}
                // aria-invalid={false}
                variant={variant || "bordered"}
                labelPlacement={labelPlacement || "outside"}
                placeholder={placeholder}
                selectionMode={multiple ? "multiple" : "single"}
                onChange={(e) => {
                    if (onChange) {
                        const selected = multiple
                            ? e.target?.value?.toString()?.split(',')
                            : e.target?.value?.toString()?.split(',');
                        onChange(selected);
                    }
                }}

                className={`${className} my-1 max-w-${width}`}
                classNames={{
                    label: "!block font-poppins !text-black text-base ",
                    trigger:
                        "relative px-3 font-poppins lg:bg-transparent gap-3 w-full inline-flex items-center  border border-[#ccc]  rounded-[12px] h-12 text-gray-800",

                    innerWrapper: 'inline-flex items-center gap-2',

                }}
            >
                {(options ?? []).map((option: ISelectOption) => (
                    <SelectItem
                        // className="h-[100]"
                        key={option.value}
                        textValue={option.title}
                    >
                        {option.title}
                    </SelectItem>
                ))}
            </Select>
            {/* {error && <span className="text-sm text-red-500 ms-2">{errors[fields?.name] as string}</span>} */}
            {error && <span className="text-red-500 font-poppins text-sm">{errors[fields?.name] as string}</span>}
        </div>
    )
}
export default CustomSelect;