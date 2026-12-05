/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_JOB_BOARD_EMBED_CODE?: string;
  readonly VITE_USE_MOCK_API?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
