import EmployersPage, { employersMetadata } from '../_company/employers-page';

// /de/hier-einstellen: the employer page in this route's language (module in _company/).
export const generateMetadata = (props) => employersMetadata(props, 'de');

export default function Page(props) {
    return <EmployersPage {...props} only="de" />;
}
