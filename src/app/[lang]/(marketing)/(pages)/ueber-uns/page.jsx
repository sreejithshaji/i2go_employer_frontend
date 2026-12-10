import AboutPage, { aboutMetadata } from '../_company/about-page';

// /de/ueber-uns: About us in this route's language (module in _company/).
export const generateMetadata = (props) => aboutMetadata(props, 'de');

export default function Page(props) {
    return <AboutPage {...props} only="de" />;
}
