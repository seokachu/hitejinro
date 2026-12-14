import { makeInfoPage } from '@/components/InfoView';

const p = makeInfoPage('esg');
export const generateMetadata = p.generateMetadata;
export default p.Page;
