import { makeInfoPage } from '@/components/InfoView';

const p = makeInfoPage('careers/process');
export const generateMetadata = p.generateMetadata;
export default p.Page;
