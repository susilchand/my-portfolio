import {
  siCss,
  siDocker,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siLaravel,
  siLucide,
  siMongodb,
  siMysql,
  siNeon,
  siNodedotjs,
  siPhp,
  siPostgresql,
  siPostman,
  siPrisma,
  siReact,
  siReacthookform,
  siReactquery,
  siReactrouter,
  siShadcnui,
  siSocketdotio,
  siTailwindcss,
  siTypescript,
  siX,
  siZod,
} from "simple-icons";

const brandIcons = {
  css: siCss,
  docker: siDocker,
  git: siGit,
  github: siGithub,
  html: siHtml5,
  javascript: siJavascript,
  laravel: siLaravel,
  lucide: siLucide,
  mongodb: siMongodb,
  mysql: siMysql,
  neon: siNeon,
  node: siNodedotjs,
  php: siPhp,
  postgresql: siPostgresql,
  postman: siPostman,
  prisma: siPrisma,
  react: siReact,
  "react-hook-form": siReacthookform,
  "react-query": siReactquery,
  "react-router": siReactrouter,
  shadcn: siShadcnui,
  socketio: siSocketdotio,
  tailwind: siTailwindcss,
  typescript: siTypescript,
  x: siX,
  zod: siZod,
};

const darkBrandIcons = new Set(["github", "prisma", "shadcn", "socketio", "x"]);
const customIconColors = {
  api: "#78aefc",
  linkedin: "#0a66c2",
  portfolio: "#78aefc",
  vscode: "#007acc",
};

const customIcons = {
  api: {
    path: "M8 8H6a3 3 0 0 0 0 6h2m8 0h2a3 3 0 0 0 0-6h-2M9 11h6",
    outline: true,
  },
  linkedin:
    "M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM3.56 9h3.56v11.45H3.56V9Z",
  portfolio: {
    path: "M4 5h16v12H4zM8 21h8m-4-4v4",
    outline: true,
  },
  vscode:
    "M17.5 2 8.7 8.8 4.9 5.9 2 7.1v9.8l2.9 1.2 3.8-2.9 8.8 6.8L22 20V4L17.5 2ZM5.2 15.1V8.9l4.7 3.1-4.7 3.1Zm13.3.9L12 12l6.5-4v8Z",
};

export function BrandIcon({ name, className = "" }) {
  const brandIcon = brandIcons[name];
  const customIcon = customIcons[name];
  const path =
    brandIcon?.path ?? customIcon?.path ?? customIcon;
  const color = brandIcon
    ? `#${brandIcon.hex}`
    : customIconColors[name] ?? "currentColor";
  const iconClassName = darkBrandIcons.has(name)
    ? `${className} brand-icon--dark`
    : className;

  return (
    <svg
      className={iconClassName}
      viewBox="0 0 24 24"
      fill={customIcon?.outline ? "none" : color}
      stroke={customIcon?.outline ? color : undefined}
      strokeWidth={customIcon?.outline ? "1.6" : undefined}
      strokeLinecap={customIcon?.outline ? "round" : undefined}
      strokeLinejoin={customIcon?.outline ? "round" : undefined}
      style={{ color }}
      aria-hidden="true"
      focusable="false"
    >
      {path && <path d={path} />}
    </svg>
  );
}

export function ArrowRight({ className = "" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M4 12h15m-6-6 6 6-6 6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ArrowUpRight({ className = "" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M7 17 17 7M8 7h9v9"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ArrowUp({ className = "" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M12 19V5m-6 6 6-6 6 6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Download({ className = "" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M12 3v12m-5-5 5 5 5-5M5 20h14"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
