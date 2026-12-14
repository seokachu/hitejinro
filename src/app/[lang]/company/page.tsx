import { makeInfoPage } from '@/components/InfoView';

const p = makeInfoPage('company');
export const generateMetadata = p.generateMetadata;
export default p.Page;
