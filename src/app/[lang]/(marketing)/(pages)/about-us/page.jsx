import AboutPage, { aboutMetadata } from '../_company/about-page';

// /en/about-us: About us in this route's language (module in _company/).
export const generateMetadata = (props) => aboutMetadata(props, 'en');

export default function Page(props) {
    return <AboutPage {...props} only="en" />;
}
