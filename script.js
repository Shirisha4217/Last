const selectAll = document.getElementById('selectAll');
const categoryCheckboxes = document.querySelectorAll('.category-checkbox');
const itemCheckboxes = document.querySelectorAll('.item-checkbox');

// When 'Select All' checkbox changes
selectAll.addEventListener('change', () => {
    const checked = selectAll.checked;

    // Check/uncheck all category checkboxes
    categoryCheckboxes.forEach(catBox => catBox.checked = checked);

    // Check/uncheck all item checkboxes
    itemCheckboxes.forEach(item => item.checked = checked);
});

// When a category checkbox changes
categoryCheckboxes.forEach(categoryBox => {
    categoryBox.addEventListener('change', () => {
        const category = categoryBox.getAttribute('data-category');
        const items = document.querySelectorAll(`.item-checkbox[data-category="${category}"]`);
        items.forEach(item => item.checked = categoryBox.checked);
        updateSelectAll();
    });
});

// When any individual item checkbox changes
itemCheckboxes.forEach(item => {
    item.addEventListener('change', () => {
        const category = item.getAttribute('data-category');
        const items = document.querySelectorAll(`.item-checkbox[data-category="${category}"]`);
        updateCategory(category, items);
        updateSelectAll();
    });
});

// Update the category checkbox based on its items
function updateCategory(category, items) {
    const categoryBox = document.querySelector(`.category-checkbox[data-category="${category}"]`);
    categoryBox.checked = Array.from(items).every(i => i.checked);
}

// Update the 'select all' checkbox based on categories' items
function updateSelectAll() {
    // Get all categories
    const allCategories = Array.from(categoryCheckboxes).map(catBox => catBox.getAttribute('data-category'));
    
    // Check if all items are checked for all categories
    const allChecked = allCategories.every(category => {
        const items = document.querySelectorAll(`.item-checkbox[data-category="${category}"]`);
        return Array.from(items).every(item => item.checked);
    });
    
    selectAll.checked = allChecked;
}