export const getBaseURL = (url: string) => {
    return url + "/";
};

export const convertPhoneNumberValue = (phone: string, countryCode: string) => {
    let phoneNumber = phone;
    phoneNumber = phoneNumber.replace(`+${countryCode} `, '');
    phoneNumber = phoneNumber.replace("-", '');
    phoneNumber = phoneNumber.replace(" ", '');
    phoneNumber = phoneNumber.replace("(", '');
    phoneNumber = phoneNumber.replace(")", '');
    return phoneNumber;
}

export const convertlbhValue = (length: number, width: number, height: number) => {
    return `${length}x${width}${height ? `x${height}` : ''} mm`;
}