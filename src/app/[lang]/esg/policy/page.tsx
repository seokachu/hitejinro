import { makeInfoPage } from '@/components/InfoView';

const p = makeInfoPage('esg/policy');
export const generateMetadata = p.generateMetadata;
export default p.Page;
