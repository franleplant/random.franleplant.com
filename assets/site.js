const root = document.documentElement
const preferences = {
  get(key) {
    try { return localStorage.getItem(key) } catch { return null }
  },
  set(key, value) {
    try { localStorage.setItem(key, value) } catch {}
  }
}

root.dataset.theme = preferences.get("theme") || "light"
root.dataset.layout = preferences.get("layout") || "list"

document.addEventListener("DOMContentLoaded", () => {
  const theme = document.querySelector("#theme")
  theme.hidden = false
  theme.setAttribute("aria-pressed", root.dataset.theme === "dark")
  theme.onclick = () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark"
    theme.setAttribute("aria-pressed", root.dataset.theme === "dark")
    preferences.set("theme", root.dataset.theme)
  }

  const shuffle = document.querySelector("#shuffle")
  const paths = shuffle.dataset.links.trim().split(" ").filter(path => path && path !== location.pathname)
  shuffle.hidden = !paths.length
  shuffle.onclick = () => location.assign(paths[Math.floor(Math.random() * paths.length)])

  const archive = document.querySelector("#posts")
  if (!archive) return

  const entries = [...archive.querySelectorAll("article")]
  const filters = archive.querySelectorAll("[data-filter]")
  const views = archive.querySelectorAll("[data-layout]")
  for (const group of archive.querySelectorAll("[role=group]")) group.hidden = false

  function filterPosts(language) {
    for (const button of filters) button.setAttribute("aria-pressed", button.dataset.filter === language)
    for (const post of entries) post.hidden = language !== "all" && post.dataset.language !== language
  }

  function setLayout(layout) {
    root.dataset.layout = layout
    for (const button of views) button.setAttribute("aria-pressed", button.dataset.layout === layout)
  }

  for (const button of views) button.onclick = () => {
    setLayout(button.dataset.layout)
    preferences.set("layout", button.dataset.layout)
  }
  for (const button of filters) button.onclick = () => {
    const lang = button.dataset.filter
    filterPosts(lang)
    const url = new URL(location.href)
    if (lang === "all") url.searchParams.delete("lang")
    else url.searchParams.set("lang", lang)
    history.replaceState(null, "", url)
  }
  const lang = new URLSearchParams(location.search).get("lang")
  filterPosts(["en", "es"].includes(lang) ? lang : "all")
  setLayout(root.dataset.layout)
})
