/** Product screens. Everything else, including the 404 page, is a public page. */
const APP_ROUTES = ["/admin", "/chat", "/goals", "/insights", "/journal", "/memory", "/profile", "/reviewer-login", "/settings"]

/** Public pages open with a section that sets its own space under the floating header. */
export function isPublicPage(pathname: string | null): boolean {
    return pathname !== null && !APP_ROUTES.some((route) => pathname === route || pathname.startsWith(`${route}/`))
}
