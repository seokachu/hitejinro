import { makeInfoPage } from '@/components/InfoView';

const p = makeInfoPage('esg/sports');
export const generateMetadata = p.generateMetadata;
export default p.Page;
