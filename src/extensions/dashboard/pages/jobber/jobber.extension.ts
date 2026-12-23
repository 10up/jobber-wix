import { extensions } from '@wix/custom-extensions';
import { DASHBOARD_PAGE_ID } from '../../../../utils/ids';

export default extensions.dashboardPage({
	id: DASHBOARD_PAGE_ID,
	title: 'Jobber',
	routePath: '',
	component: './extensions/dashboard/pages/jobber/jobber.tsx',
});
