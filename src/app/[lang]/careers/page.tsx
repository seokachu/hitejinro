import { makeInfoPage } from '@/components/InfoView';

const p = makeInfoPage('careers');
export const generateMetadata = p.generateMetadata;
export default p.Page;
