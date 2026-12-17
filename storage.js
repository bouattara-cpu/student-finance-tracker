// storage.js

export const Storage = {
async loadRecords() {
    // 1. Verify if data already exist in the localStorage
    const savedData = localStorage.getItem('student_transactions');
    if (savedData) {
        try { 
        return JSON.parse(savedData);
} catch (e) {
    console.error('Error while reading from localStorage:', e);
    }
}

// 2. If not, load the default seed.json file 
try {
    const response = await fetch('./seed.json');
    if (!response.ok) {
        throw new Error('Error loading initial data');
    }
    const initialData = await response.json();

    // Save to localStorage for future visits
    localStorage.setItem('student_transactions', JSON.stringify(initialData));
    return initialData;
} catch (error) {
    console.error('Unable to load seed.json :', error);
    return[];
    }
},

saveRecords(transactions) {
    try {
    localStorage.setItem('student_transactions', JSON.stringify(transactions));
    } catch (e) {
        console.error('Save error:', e);
    }
},

getBudgetCap() {
    try {
    const cap = localStorage.getItem('student_budget_cap');
    return cap ? parseFloat(cap) : 500;
} catch (e) {
    console.error('Error saving the budget:',e);
    }   
},

saveBudgetCap(cap) {
    try {
        localStorage.setItem('student_budget_cap', cap.toString());
    } catch (e) {
        console.error('Error saving the budget:', e);
    }
}
};