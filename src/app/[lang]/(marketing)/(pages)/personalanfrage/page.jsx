import RecruitmentPage, { recruitmentMetadata } from '../_company/recruitment-page';

// /de/personalanfrage: the recruitment call in this route's language (module in _company/).
export const generateMetadata = (props) => recruitmentMetadata(props, 'de');

export default function Page(props) {
    return <RecruitmentPage {...props} only="de" />;
}
