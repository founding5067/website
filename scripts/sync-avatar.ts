// Copies the Bluesky avatar to src/static/me.jpg. Runs before every build.
// Never fails the build: on any error the committed me.jpg is kept.
const handle = 'colebraswell.com'
const out = new URL('../src/static/me.jpg', import.meta.url)

try {
  const api = `https://public.api.bsky.app/xrpc/app.bsky.actor.getProfile?actor=${handle}`
  const profile = await (await fetch(api)).json()
  if (!profile.avatar) throw new Error('profile has no avatar')

  const res = await fetch(`${profile.avatar}@jpeg`)
  if (!res.ok) throw new Error(`avatar request failed: ${res.status}`)

  await Bun.write(out, await res.arrayBuffer())
  console.log(`Synced avatar from Bluesky (@${handle})`)
} catch (err) {
  console.warn(`Avatar sync skipped, keeping existing me.jpg: ${err}`)
}
