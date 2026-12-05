export const env = {
  useMockApi: (import.meta.env.VITE_USE_MOCK_API ?? 'true') !== 'false',
  jobBoardEmbedCode: (import.meta.env.VITE_JOB_BOARD_EMBED_CODE ?? '').trim(),
};
