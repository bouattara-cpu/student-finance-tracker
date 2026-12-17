export const search = {
    filterRecords (records, query, caseSensitive = false) {
        if (!query || query.trim() === '') {
            return records;
        }
   try {
    const flags = caseSensitive ? 'g' : 'gi';
    const regex = new RegExp(query, flags);
    return records.filter(record => {
    return (
        regex.test(record.description) ||
        regex.test(record.category) ||
        regex.test(record.amount !== undefined ? record.amount.toString(): '') ||
        regex.test(record.date)
    );
});
    } catch (error) {
        // If the user types an invalid regex pattern (e.g. unclosed brackets '['), catch the error gracefully
        console.warn('invalid regex pattern:', error.message);
        return records;
             }
        
        }
   };