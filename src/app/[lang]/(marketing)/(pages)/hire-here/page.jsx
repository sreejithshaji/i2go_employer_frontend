import EmployersPage, { employersMetadata } from '../_company/employers-page';

// /en/hire-here: the employer page in this route's language (module in _company/).
export const generateMetadata = (props) => employersMetadata(props, 'en');

export default function Page(props) {
    return <EmployersPage {...props} only="en" />;
}
