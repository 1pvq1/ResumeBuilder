export interface ActiveEditLease { resource: string; clientId: string; token: string }
const leases = new Map<string, ActiveEditLease>();

export function registerEditLease(lease: ActiveEditLease) { leases.set(lease.resource, lease); }
export function unregisterEditLease(resource: string) { leases.delete(resource); }

export function currentRouteEditLease(): { resource: string; clientId?: string; token?: string } | null {
  if (typeof window === "undefined") return null;
  const route = location.pathname;
  const resume = /^\/resume\/my\/([^/]+)\/edit$/.exec(route);
  const blog = /^\/blog\/manage\/([^/]+)\/edit$/.exec(route);
  const resource = resume ? `resume:${resume[1]}` : blog ? `blog:${blog[1]}` : null;
  if (!resource) return null;
  return leases.get(resource) ?? { resource };
}
