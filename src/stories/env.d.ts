// Storybook's Vite builder exposes STORYBOOK_* env vars on import.meta.env.
// Shapes match vite/client so the declarations merge if those types are ever loaded.
interface ImportMetaEnv {
  readonly STORYBOOK_GITHUB_EVENT_NAME?: string;
  readonly STORYBOOK_GITHUB_RUN_ID?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
