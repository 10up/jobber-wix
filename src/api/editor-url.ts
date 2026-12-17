import type { APIRoute } from '@wix/custom-extensions/types';
import { editor } from '@wix/urls';

export const GET: APIRoute = async () => {
	try {
		const response = await editor.getEditorUrls();
		return Response.json(response);
	} catch (error) {
		console.error(error);
		return Response.json({ error: 'Failed to get editor urls' }, { status: 500 });
	}
};
