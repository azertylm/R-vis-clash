// Le mode nuit est piloté par la barre officielle Alphabette (data-ab-theme sur <html>).
// On force la classe .dark utilisée par les styles de l'appli à suivre ce réglage.
const root = document.documentElement;
const appliquer = () => {
  const nuit = root.dataset.abTheme === 'nuit';
  if (root.classList.contains('dark') !== nuit) root.classList.toggle('dark', nuit);
};
new MutationObserver(appliquer).observe(root, { attributes: true, attributeFilter: ['data-ab-theme', 'class'] });
appliquer();
export {};
