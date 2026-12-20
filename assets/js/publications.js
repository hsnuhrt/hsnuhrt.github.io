const search = document.querySelector("input[type=search]");
const articles = document.querySelectorAll("#publications article");
const results = document.querySelector("#publications [role=status]");

function refresh() {
  const query = search.value.trim().replace(/\s+/g, " ").toLowerCase();
  let count = 0;
  for (const row of articles) {
    row.hidden = !row.textContent.replace(/\s+/g, " ").toLowerCase().includes(query);
    if (!row.hidden) count++;
  }
  results.textContent = !query ? "" : count ? count + " of " + articles.length : "No matches";
}

search.oninput = refresh;
document.querySelectorAll('.feature, a[href$="#publications"]').forEach((link) => {
  link.onclick = () => {
    search.value = "";
    refresh();
  };
});
refresh();
