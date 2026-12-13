const dashboardEl = document.getElementById('dashboard');

dashboardEl.addEventListener('click', (e) => {
  const addLinkBtn = document.querySelectorAll('.add-link');
  if (addLinkBtn) {
    e.preventDefault();
    const targetGroupId =
      addLinkBtn.closest('[data-bookmarkId]').dataset.bookmarkId;
  }
  console.log(targetGroupId);
});
