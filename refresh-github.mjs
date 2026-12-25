// Cache only the fields displayed publicly. A network failure keeps the last snapshot.
import { writeFile } from 'node:fs/promises'
try {
  const response = await fetch(
    'https://api.github.com/users/Rameshrri/repos?per_page=100&sort=pushed',
    { signal: AbortSignal.timeout(4000) },
  )
  if (!response.ok) throw Error('HTTP ' + response.status)
  const repositories = await response.json()
  const recent = repositories
    .filter((r) => !r.fork && !r.private && r.pushed_at && /^[\w.-]+$/.test(r.name))
    .slice(0, 3)
    .map((r) => ({ name: r.name, pushed: r.pushed_at.slice(0, 10) }))
  await writeFile(
    new URL('./src/data/github.json', import.meta.url),
    JSON.stringify(recent, null, 2) + '\n',
  )
} catch (error) {
  console.warn('Using cached GitHub links.', error.message)
}
