import { extensions } from '@wix/custom-extensions';
import { DASHBOARD_PAGE_ID, JOBBER_WIDGET_ID } from '../../../../utils/ids';

export default extensions.customElement({
	id: JOBBER_WIDGET_ID,
	name: 'Jobber Forms',
	width: {
		defaultWidth: 450,
		allowStretch: true,
	},
	height: {
		defaultHeight: 200,
	},
	installation: {
		autoAdd: true,
	},
	behaviors: {
		dashboard: {
			dashboardPageComponentId: DASHBOARD_PAGE_ID,
		},
	},
	presets: [
		{
			id: '6a9a4fd7-c4de-41e5-b0cf-9347d6205b14',
			name: 'Jobber Forms',
			thumbnailUrl: '{{BASE_URL}}/jobber-widget/thumbnail.png',
		},
	],
	tagName: 'jobber-widget',
	element: './extensions/site/widgets/jobber-widget/jobber-widget.tsx',
	settings: './extensions/site/widgets/jobber-widget/jobber-widget.panel.tsx',
});
