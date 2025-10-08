export const ZIP_PATTERN = /^\d{6}$/;

export const validatingzip = (zip) => {
    if(!ZIP_PATTERN.test(zip)){
        return 'ZIP must be of 6 digits';
    }
    return null;
};