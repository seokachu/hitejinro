import { makeInfoPage } from '@/components/InfoView';

const p = makeInfoPage('esg/partnership');
export const generateMetadata = p.generateMetadata;
export default p.Page;
