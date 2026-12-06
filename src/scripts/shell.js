// Tiny read-only shell over a virtual file tree.
// Directory: { dir: { name: node } }   File: { text, url? }
export function createShell(root) {
  let cwd = [];

  const lookup = (parts) =>
    parts.reduce((node, p) => (node?.dir && Object.hasOwn(node.dir, p) ? node.dir[p] : undefined), root);

  const resolve = (path = '') => {
    const parts = path.startsWith('~') || path.startsWith('/') ? [] : [...cwd];
    for (const p of path.replace(/^~/, '').split('/')) {
      if (p === '..') parts.pop();
      else if (p && p !== '.') parts.push(p);
    }
    return parts;
  };

  const names = (node) => Object.entries(node.dir).map(([n, c]) => (c.dir ? `${n}/` : n));
  const prompt = () => ['~', ...cwd].join('/');

  const commands = {
    help: () => ({
      out: [
        'ls [dir]     list files',
        'cd <dir>     change directory (cd .. goes back)',
        'cat <file>   read a file',
        'open <file>  open a file as a page',
        'pwd, whoami, clear, help',
      ].join('\n'),
    }),
    pwd: () => ({ out: prompt() }),
    whoami: () => ({ out: root.dir['about.txt'].text }),
    clear: () => ({ clear: true }),
    ls: (arg) => {
      const node = lookup(resolve(arg || '.'));
      if (!node) return { out: `ls: ${arg}: No such file or directory` };
      return { out: node.dir ? names(node).join('  ') || '# nothing here yet' : arg };
    },
    cd: (arg = '~') => {
      const parts = resolve(arg);
      const node = lookup(parts);
      if (!node) return { out: `cd: ${arg}: No such file or directory` };
      if (!node.dir) return { out: `cd: ${arg}: Not a directory` };
      cwd = parts;
      return { out: '' };
    },
    cat: (arg) => {
      if (!arg) return { out: 'usage: cat <file>' };
      const node = lookup(resolve(arg));
      if (!node) return { out: `cat: ${arg}: No such file or directory` };
      return { out: node.dir ? `cat: ${arg}: Is a directory` : node.text };
    },
    open: (arg) => {
      const node = arg && lookup(resolve(arg));
      return node?.url ? { out: '', url: node.url } : { out: `open: ${arg ?? ''}: nothing to open` };
    },
  };

  const run = (line) => {
    const [name, arg] = line.trim().split(/\s+/);
    if (!name) return { out: '' };
    return Object.hasOwn(commands, name)
      ? commands[name](arg)
      : { out: `${name}: command not found (try "help")` };
  };

  // Completes the last word of the line when there is exactly one match.
  const complete = (line) => {
    const words = line.split(' ');
    const last = words.pop();
    const cut = last.lastIndexOf('/') + 1;
    const head = last.slice(0, cut);
    const node = lookup(resolve(head || '.'));
    const pool = words.length ? (node?.dir ? names(node) : []) : Object.keys(commands);
    const hits = pool.filter((n) => n.startsWith(last.slice(cut)));
    return hits.length === 1 ? [...words, head + hits[0]].join(' ') : line;
  };

  return { run, complete, prompt };
}
