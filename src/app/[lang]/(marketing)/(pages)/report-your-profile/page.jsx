import CandidatesPage, { candidatesMetadata } from '../_company/candidates-page';

// /en/report-your-profile: the candidate page in this route's language (module in _company/).
export const generateMetadata = (props) => candidatesMetadata(props, 'en');

export default function Page(props) {
    return <CandidatesPage {...props} only="en" />;
}
