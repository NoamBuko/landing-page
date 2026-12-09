import LegalPage, { legalMetadata } from '@/components/LegalPage';

type Props = { params: Promise<{ lang: string }> };

export const generateMetadata = ({ params }: Props) => legalMetadata('accessibility', params);

export default function Page({ params }: Props) {
  return <LegalPage page="accessibility" params={params} />;
}
