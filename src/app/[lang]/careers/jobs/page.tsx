import { makeInfoPage } from '@/components/InfoView';

const p = makeInfoPage('careers/jobs');
export const generateMetadata = p.generateMetadata;
export default p.Page;
