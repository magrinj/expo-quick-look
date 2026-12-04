import { docsLlms } from '@/lib/source';
import { basePath, siteUrl } from '@/lib/shared';

export const revalidate = false;

// Page URLs come out root-relative; agents fetch llms.txt on its own, so make them absolute.
export async function GET() {
  const index = await docsLlms.index();
  return new Response(index.replaceAll('](/', `](${siteUrl}${basePath}/`));
}
