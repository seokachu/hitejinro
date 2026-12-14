import { makeInfoPage } from '@/components/InfoView';

const p = makeInfoPage('brands/guide');
export const generateMetadata = p.generateMetadata;
export default p.Page;
