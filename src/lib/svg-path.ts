export function splitSubpaths(path: string): string[] {
  return path
    .split(/(?=M)/)
    .map((subpath) => subpath.trim())
    .filter(Boolean)
}
