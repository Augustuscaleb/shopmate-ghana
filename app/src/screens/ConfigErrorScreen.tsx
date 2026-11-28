import { Banner, BrandedScreen } from '../ui/kit';

/** Shown when the app build is missing its configuration (Stage 1C-3.4 on the v2 kit). */
export function ConfigErrorScreen({ problems }: { problems: string[] }) {
  return (
    <BrandedScreen title="Setup needed" subtitle="This build of the app is not configured correctly.">
      {problems.map((p) => <Banner key={p} tone="danger" message={p} />)}
    </BrandedScreen>
  );
}
