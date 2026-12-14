import { makeInfoPage } from '@/components/InfoView';

const p = makeInfoPage('esg/csr');
export const generateMetadata = p.generateMetadata;
export default p.Page;
