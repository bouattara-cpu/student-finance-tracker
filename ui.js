export const UI = {
    renderTable (records, onEdit, onDelete) {
        const tbody = document.getElementById('table-body');
        if (!tbody) return;

        tbody.innerHTML = '';

        if (records.length === 0) {
            tbody.innerHTML = `<tr><td colspan="5" style="text-align: center; color: #64748b;">No transactions found.</td></tr>`;
            return;
        }

        records.forEach(record => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
            <td>${this.escapeHTML(record.description)}</td>
            <td>$${parseFloat(record.amount).toFixed(2)}</td>
            <td><span
            class="badge">${this.escapeHTML(record.category)}</span></td>
            <td>${this.escapeHTML(record.date)}</td>
            <td>
                <button class="btn-edit" data-id="${record.id}" style="padding: 0.25rem 0.5rem; font-size: 0.875rem; background: #e0f2fe; color: #0369a1; border: none; border-radius: 4px; cursor: pointer; margin-right: 4px;">Edit</button>
                    <button class="btn-delete" data-id="${record.id}" style="padding: 0.25rem 0.5rem; font-size: 0.875rem; background: #fee2e2; color: #b91c1c; border: none; border-radius: 4px; cursor: pointer;">Delete</button>
            </td>
        `;
        tbody.appendChild(tr);
        });

        // Attach event listeners to action buttons
        tbody.querySelectorAll('.btn-edit').forEach(btn => {
            btn.addEventListener('click', () => onEdit(btn.getAttribute('data-id')));
    });

    tbody.querySelectorAll('.btn-delete').forEach(btn => {
        btn.addEventListener('click', () => onDelete(btn.getAttribute('data-id')));
    });
},

renderStats(records, budgetCap) {
    const totalRecordsEl = document.getElementById('stat-total-records');
    const totalSpentEl = document.getElementById('Stat-total-spent');
        const topCategoryEl = document.getElementById('stat-top-category');
        const budgetAlertEl = document.getElementById('budget-alert');


        if (!totalRecordsEl || !totalSpentEl || !topCategoryEl) return;

const totalRecords = records.length;
const totalSpent = records.reduce((sum, r) => sum + parseFloat(r.amount || 0), 0);

        totalRecordsEl.textContent = totalRecords;
        totalSpentEl.textContent = `$${totalSpent.toFixed(2)}`;

        // Calculate top category 
        if (totalRecords > 0) {
            const categoryCounts = {};
            records.forEach(r => {
                categoryCounts[r.category] =
(categoryCounts[r.category] = (categoryCounts[r.category] || 0) + parseFloat(r.amount));
                });
                let topCat = '_';
                let maxAmount = -1;
                for (const [cat,amt] of Object.entries(categoryCounts)) {
                if (amt > maxAmount) {
                        maxAmount = amt ;
                        topCat = `${cat} ($${amt}.toFixed(2)})`;
        }

}
        topCategoryEl.textContent = topCat;
        } else {
            topCategoryEl.textContent = '-'; 
        }
            // Budget Cap Alert
            if (budgetAlertEl) {
                if (totalSpent > budgetCap) {
                budgetAlertEl.textContent = `Warning: You have exceeded your monthly budget cap of $${budgetCap.toFixed(2)}`;
                budgetAlertEl.className = 'alert-message';
                budgetAlertEl.style.backgroundColor = '#fef2f2';
                budgetAlertEl.style.color = '#991b1b'
            } else {
                budgetAlertEl.textContent = `Budget status: Within limit ($${totalSpent.toFixed(2)} / $${budgetCap.toFixed(2)})`;
                budgetAlertEl.className = 'alert-message';
                budgetAlertEl.style.backgroundColor = '#f0fdf4';
                budgetAlertEl.style.color = '#15803d';
                }
            }
        },

        displayErrors(errors) {
        // Clear all previous errors
        document.querySelectorAll('.error-msg').forEach(el => el.textContent = '');

            for (const [field, msg] of Object.entries(errors)) {
            const errorEl = document.getElementById(`error-${field}`);
            if (errorEl) {
                errorEl.textContent = msg;
                }
            }
        },

        clearForm() {
            document.getElementById('transaction-form').reset();
            document.getElementById('record-id').value = '';
             document.querySelectorAll('.error-msg').forEach(el => el.textContent = '');
        },

         populateForm(record) {
             document.getElementById('record-id').value = record.id;
             document.getElementById('description').value = record.description;
            document.getElementById('amount').value = record.amount;
            document.getElementById('category').value = record.category;
            document.getElementById('date').value = record.date;
        },

             escapeHTML(str) {
             return str.replace(/[&<>'"]/g,
             tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
            );
        }
    };
