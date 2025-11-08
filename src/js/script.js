document.addEventListener('DOMContentLoaded', () => {
    const masterCheckbox = document.querySelector('.master-checkbox');
    const pageCheckboxes = document.querySelectorAll('.page-checkbox');
    const pageItems = document.querySelectorAll('.page-item');
    const doneButton = document.querySelector('.done-button');
  
    function updateMasterState() {
      const allChecked = Array.from(pageCheckboxes).every(cb => cb.checked);
      const someChecked = Array.from(pageCheckboxes).some(cb => cb.checked);
      masterCheckbox.checked = allChecked;
      masterCheckbox.indeterminate = someChecked && !allChecked;
  
      if (masterCheckbox.indeterminate) {
        masterCheckbox.classList.add('indeterminate');
      } else {
        masterCheckbox.classList.remove('indeterminate');
      }
    }
  
    masterCheckbox.addEventListener('change', function() {
      pageCheckboxes.forEach(cb => {
        cb.checked = this.checked;
        cb.classList.remove('indeterminate');
      });
      updateMasterState();
    });
  
    pageCheckboxes.forEach(cb => {
      cb.addEventListener('change', () => {
        updateMasterState();
      });
    });
  
    doneButton.addEventListener('click', () => {
      console.log('Done clicked');
    });
  });
  