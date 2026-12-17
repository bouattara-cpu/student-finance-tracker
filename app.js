import { State } from './state.js';
import { UI } from './ui.js';
import { Validators } from './validators.js';
import { Storage } from './storage.js'

document.addEventListener('DOMContentLoaded', async () => {
    // 1. Initilize the application state (load seed.json or localStorage)
    await State.init();

    // 2. Initial display of the view
    refreshView();

    // Event Listener: Live Regex Search
        const searchInput = document.getElementById('search-input');
        const caseToggle = document.getElementById('case-sensitive-toggle');

        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                State.searchQuery = e.target.value;
                refreshView ();
            });
        }

        if (caseToggle) {
            caseToggle.addEventListener('change', (e) => {
                State.caseSensitive = e.target.checked;
                refreshView();
            });
        }

    // Event Listener: Sorting the array
        document.querySelectorAll('.sort-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const field = btn.getAttribute('data-sort');
                if (State.sortField === field) {
                State.sortAscending = !State.sortAscending;
                } else {
                State.sortField = field;
                State.sortAscending = true; 
            }
            refreshView();
        });
    });

    // Event Listener: Form submission (Add / Modify)
    const form = document.getElementById('transaction-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const id = document.getElementById('record-id').value;
            const description = document.getElementById('description').value;
            const amount = document.getElementById('amount').value;
            const category = document.getElementById('category').value;
            const date = document.getElementById('date').value;
            const formData = { description, amount, category, date };

            // Validate the fields
            const validation = Validators.validateTransaction(formData);
            if (!validation.isValid) {
                UI.displayErrors(validation.errors);
                return;
         }

         // Clean up errors
         UI.displayErrors({});

         if (id) {
            State.updateRecord(id, formData);
         } else {
            State.addRecord(formData);
         }

         UI.clearForm();
         refreshView();
    });
}

    // Event Listener: Budget Cap Configuration
        const budgetInput = document.getElementById('budget-cap-input');
        const setCapBtn = document.getElementById ('set-cap-btn');
        if (budgetInput) {
            budgetInput.value = State.budgetCap;
        }
 
        if (setCapBtn) {
            setCapBtn.addEventListener('click', () => {
                const val = parseFloat (budgetInput.value);
                if (!isNaN(val) && val > 0) {
                    State.setBudgetCap(val);
                    refreshView();
                    alert ('Monthly budget cap updated successfully!');
                } else {
                    alert('Please enter a valid budget amount.');
                }
            });
        }

   // Event Listener : Export JSON
   const exportBtn = document.getElementById('export-json-btn');
   if (exportBtn) {
    exportBtn.addEventListener('click', () => {
        const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent (JSON.stringify(State.records, null, 2));
        const downloadAnchor = document.createElement('a');
        downloadAnchor.setAttribute("href", dataStr);
        downloadAnchor.setAttribute("download", "student_finance_backup.json");
        document.body.appendChild(downloadAnchor);
        downloadAnchor.click ();
        downloadAnchor.remove ();
    });
}

    // Event Listener : Import JSON
    const importFile = document.getElementById('import-json-file');
    const importError = document.getElementById('import-error');
    if (importFile) {
        importFile.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (!file) return;

            const reader = new FileReader();
            reader.onload = async (Event) => {
                try {
                    const parsedData = JSON.parse(Event.target.result);
                    if (!Array.isArray(parsedData)) {
                        throw new Error ('Imported JSON must be an array of transactions.');
                    }
                    State.records = parsedData;
                    Storage.saveRecords (parsedData);
                    refreshView ();
                    if (importError) importError.textContent = '';
                    alert('Data imported successfully!');
                } catch (err) {
                    if (importError) importError.textContent = 'Error parsing JSON: ' + err.message;
                }
            };
            reader.readAsText(file);
        });
    }
});

function refreshView() {
    const records = State.getFilteredAndSortedRecords();
    UI.renderTable(records, handleEdit, handleDelete);
    UI.renderStats(State.records, State.budgetCap);
}

function handleEdit(id) {
    const record = State.records.find(r => r.id === id);
    if (record) {
        UI.populateForm(record);
        const formSection = document.getElementById('form-section');
        if (formSection) {
            window.scrollTo({ top: formSection.offsetTop, behavior:'smooth'});
        }
    }
}

function handleDelete (id) {
    if (confirm('Are you sure you want to delete this transaction?')) {
        State.deleteRecord(id);
        refreshView();
    }
}