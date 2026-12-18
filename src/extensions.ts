import { app } from '@wix/custom-extensions';
import jobberDashboardPage from './extensions/dashboard/pages/jobber/jobber.extension';
import jobberWidget from './extensions/site/widgets/jobber-widget/jobber-widget.extension';

export default app().use(jobberDashboardPage).use(jobberWidget);
