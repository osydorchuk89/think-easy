export const formatDate = (date: Date) => {
    const dateObj = new Date(date);
    return dateObj.toLocaleDateString();
};
