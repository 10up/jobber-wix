import type { APIRoute } from '@wix/custom-extensions/types';
import { auth } from '@wix/essentials';
import { appInstances } from '@wix/app-management';

/**
 * Return the app instance and site for the caller's site.
 *
 * Only signed-in site members and Wix users, such as the site owner in the Editor,
 * may call it. This matches the old web method's SiteMember permission.
 *
 * @returns {Promise<Response>} The instance and site, or an error response.
 */
export const GET: APIRoute = async () => {
	try {
		const { subjectType } = await auth.getTokenInfo();
		if (subjectType !== 'MEMBER' && subjectType !== 'USER') {
			return Response.json({ error: 'Forbidden' }, { status: 403 });
		}

		const elevatedGetAppInstance = auth.elevate(appInstances.getAppInstance);
		const { instance, site } = await elevatedGetAppInstance();
		return Response.json({ instance, site });
	} catch (error) {
		console.error(error);
		return Response.json({ error: 'Failed to get app instance' }, { status: 500 });
	}
};
