import { defineEventHandler } from 'nuxt/server'

// `event.context.cloudflare` for Nitro v2 handlers is provided by Nuxt itself since nuxt/nuxt#36512.
// What is still missing: in-process sub-requests (`$fetch('/…')`, `serverFetch`) are built without the
// worker runtime, so handlers reading `event.req.runtime.cloudflare.env` see no bindings. @nuxt/content's
// SQL dump handler then can't find ASSETS, falls through to the catch-all page and deadlocks the request.
export default defineEventHandler((event) => {
  const req = event.req as typeof event.req & { runtime?: Record<string, any> }
  const env = (globalThis as any).__env__
  if (!env || req.runtime?.cloudflare) return
  req.runtime = { ...req.runtime, cloudflare: { env } }
})
