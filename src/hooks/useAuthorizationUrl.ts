import { useState, useEffect } from 'react';
import { dashboard } from '@wix/dashboard';
import { getAuthUrl } from '../utils/api';
import { getAppInstanceFromUrl } from '../utils/wix';
import { DASHBOARD_PAGE_ID } from '../utils/ids';

async function getAuthorizationUrl() {
	const instance = getAppInstanceFromUrl();
	const returnUrl = await dashboard.getPageUrl({
		pageId: DASHBOARD_PAGE_ID,
	});
	return getAuthUrl(instance, returnUrl);
}

export function useAuthorizationUrl() {
	const [authUrl, setAuthUrl] = useState('');

	useEffect(() => {
		getAuthorizationUrl().then((url) => {
			setAuthUrl(url);
		});
	}, []);

	return authUrl;
}
