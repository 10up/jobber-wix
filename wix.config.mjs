// @ts-check
import { defineWixConfig } from '@wix/cli/config';
import customExtensions from '@wix/custom-extensions/flow';

const appId = 'caff3654-7b26-44e5-b8a1-f7b64e11aa36';

export default defineWixConfig({
	flows: [
		customExtensions({
			appId,
			projectId: 'jobber',
		}),
	],
});
