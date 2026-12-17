export const Validators = {
    validateDescription(desc) {
        if (!desc || desc.trim() === '') {
            return 'Descriptionis required.';
        }
        if (desc.trim().length < 3) {
            return 'Description must be at least 3 characters long.';
        }
        // Regex checking allowed characters (alphanumeric, spaces, basic punctuation)
        const regex = /^[a-zA-Z0-9\s.,'-]+$/;
        if (!regex.test(desc)) {
            return 'Description contains invalid characters.';
        }
        return null;
    },

    validateAmount (amount) {
        if (amount === '' || amount === null || isNaN(amount)) {
            return 'Amount is required and must be a number.';
        }
        const num = parseFloat (amount);
        if (num <= 0) {
            return 'Amount must be greater than zero.';
        }

    // Regex checking valid decimal format up to 2 decimal places
    const regex = /^\d+(\.\d{1,2})?$/;
    if (!regex.test(amount.toString())) {
        return 'Amount can have at most 2 decimal places.';
    }
    return null;
},
validateCategory(category) {
    const validCategories = ['Food', 'Books', 'Transport', 'Entertainment', 'Fees', 'Other'];
        if (!validCategories.includes(category)) {
            return 'Please select a valid category.';
        }
        return null;
},
validateDate (dateStr) {
    if (!dateStr) {
        return 'Date is required.';
    }

    // Regex checking YYYY-MM-DD format
    const regex =
    /^\d{4}-(?:0[1-9]|1[0-2])-(?:0[1-9]|[12]\d|3[01])$/;
    if (!regex.test(dateStr)) {
        return 'Date must be in YYYY-MM-DD format.';
    }
    const dateObj = new Date(dateStr);
    if (isNaN(dateObj.getTime())) {
        return 'Invalid calendar date.';
    }
    return null;
},

validateTransaction(data) {
    const errors = {};
    const descErr = this.validateDescription(data.description);
if (descErr) errors.description = descErr;

const amtErr = this.validateAmount(data.amount);
if (amtErr) errors.amount = amtErr;

const catErr = this.validateCategory(data.category);
if (catErr) errors.category = catErr;

const dateErr = this.validateDate(data.date);
if (dateErr) errors.date = dateErr;

return {
    isValid: Object.keys(errors).length === 0, 
    errors
        };
    }
};