export const apiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2024-12-02'

export const dataset =
  process.env.NEXT_PUBLIC_SANITY_DATASET || process.env.SANITY_DATASET;
export const projectId =
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || process.env.SANITY_PROJECT_ID;

if (!projectId) {
  throw new Error(
    'Missing Sanity projectId. Set NEXT_PUBLIC_SANITY_PROJECT_ID in your environment.'
  );
}

if (!dataset) {
  throw new Error(
    'Missing Sanity dataset. Set NEXT_PUBLIC_SANITY_DATASET in your environment.'
  );
}
