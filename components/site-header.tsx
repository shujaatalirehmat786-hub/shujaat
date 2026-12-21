const topics = ["About", "Work", "Process", "Experiments"];

export function Action({ href, children }: { href: string; children: string }) {
  return (
    <a className="action inline-flex items-center rounded-full bg-white" href={href}>
      {children}
      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M3 13 13 3M3 3h10v10" />
      </svg>
    </a>
  );
}

export function SiteHeader({ homePath = "", topic }: { homePath?: "" | "/"; topic?: string }) {
  return (
    <header className="absolute z-10">
      <nav className="flex items-center justify-between" aria-label="Main">
        <a href={homePath || "#"} className="brand flex items-center">
          <svg aria-hidden="true" width="33" height="34" viewBox="0 0 34 34" fill="currentColor">
            <path d="M10 1H34L27 8H13L9 12H24L31 19H5L0 13ZM24 33H0L7 26H21L25 22H33Z" />
          </svg>
          Shujaat Ali Rehmat
        </a>
        <div className="topics">
          {topics.map(name => (
            <a key={name} href={homePath + "#" + name} aria-current={topic === name ? "location" : undefined}>{name}</a>
          ))}
        </div>
        <Action href={homePath + "#contact"}>Discuss your project</Action>
      </nav>
    </header>
  );
}
