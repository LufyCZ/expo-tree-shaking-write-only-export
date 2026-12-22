// Exported and assigned, but never read or imported.
export let assignedOnly;

export function init() {
  assignedOnly = 'ok';
  return 'init() ran';
}
