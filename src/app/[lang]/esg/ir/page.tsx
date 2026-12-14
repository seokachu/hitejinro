import { makeInfoPage } from '@/components/InfoView';

const p = makeInfoPage('esg/ir');
export const generateMetadata = p.generateMetadata;
export default p.Page;
