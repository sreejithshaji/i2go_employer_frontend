import RecruitmentPage, { recruitmentMetadata } from '../_company/recruitment-page';

// /en/recruitment-call: the recruitment call in this route's language (module in _company/).
export const generateMetadata = (props) => recruitmentMetadata(props, 'en');

export default function Page(props) {
    return <RecruitmentPage {...props} only="en" />;
}
