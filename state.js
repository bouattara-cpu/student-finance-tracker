import { Storage } from './storage.js';
import { search } from './search.js';

export const State = {
    records: [],
    searchQuery: '',
    caseSensitive: false,
        sortField: 'date',
        sortAscending: false,
    budgetCap: 500,

    async init() {
        this.records = await Storage.loadRecords();
        this.budgetCap = Storage.getBudgetCap();
    },

    getFilteredAndSortedRecords() {
        let result = search.filterRecords (this.records, this.searchQuery, this.caseSensitive);

        result.sort((a, b) => {
            let valA = a[this.sortField];
            let valB = b[this.sortField];

            if (this.sortField === 'amount') {
                valA = parseFloat(valA);
                valB = parseFloat(valB);
            }

            if (valA < valB) return this.sortAscending ? -1 : 1;
            if (valA > valB) return this.sortAscending ? 1 : -1;
            return 0;
        });

        return result;
        },
        addRecord(newRecord) {
            newRecord.id = 'txn_' + Date.now();
            newRecord.createdAt = new Date().toISOString();
            newRecord.updatedAt = new Date().toISOString();
            this.records.unshift(newRecord);
            Storage.saveRecords(this.records);
    },

    updateRecord(id, updatedData) {
        const index = this.records.findIndex(r => r.id === id);
        if (index !== -1) {
            this.records[index] = {
                ...this.records[index],
                ...updatedData,
                updatedAt: new Date().toISOString()
            };
            Storage.saveRecords(this.records);
                }
            },

            deleteRecord(id) {
                this.records = this.records.filter(r => r.id !== id);
                Storage.saveRecords(this.records);
                },

                setBudgetCap(cap) {
                    this.budgetCap = cap;
                    Storage.saveBudgetCap(cap);
                    }
             };