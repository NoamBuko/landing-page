import LegalPage, { legalMetadata } from '@/components/LegalPage';

type Props = { params: Promise<{ lang: string }> };

export const generateMetadata = ({ params }: Props) => legalMetadata('privacy', params);

export default function Page({ params }: Props) {
  return <LegalPage page="privacy" params={params} />;
}
