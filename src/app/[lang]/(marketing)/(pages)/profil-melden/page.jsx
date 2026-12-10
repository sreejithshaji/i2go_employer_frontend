import CandidatesPage, { candidatesMetadata } from '../_company/candidates-page';

// /de/profil-melden: the candidate page in this route's language (module in _company/).
export const generateMetadata = (props) => candidatesMetadata(props, 'de');

export default function Page(props) {
    return <CandidatesPage {...props} only="de" />;
}
