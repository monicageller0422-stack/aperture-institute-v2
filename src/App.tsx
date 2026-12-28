/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {Layout} from './components/Layout';
import {useAppRouter} from './lib/router';
import {AboutPage} from './pages/AboutPage';
import {ContactPage} from './pages/ContactPage';
import {FaqsPage} from './pages/FaqsPage';
import {HomePage} from './pages/HomePage';
import {LearningExperiencePage} from './pages/LearningExperiencePage';
import {ProgramDetailPage} from './pages/ProgramDetailPage';
import {ProgramsPage} from './pages/ProgramsPage';

export default function App() {
  const {path, search} = useAppRouter();

  const renderPage = () => {
    switch (path) {
      case '/index.html':
        return <HomePage />;
      case '/about.html':
        return <AboutPage />;
      case '/programs.html':
        return <ProgramsPage />;
      case '/programs/english.html':
        return <ProgramDetailPage programSlug="/programs/english.html" />;
      case '/programs/examination-preparation.html':
        return <ProgramDetailPage programSlug="/programs/examination-preparation.html" />;
      case '/programs/professional.html':
        return <ProgramDetailPage programSlug="/programs/professional.html" />;
      case '/learning-experience.html':
        return <LearningExperiencePage />;
      case '/faqs.html':
        return <FaqsPage />;
      case '/contact.html':
        return <ContactPage search={search} />;
      default:
        return <HomePage />;
    }
  };

  return <Layout currentPath={path}>{renderPage()}</Layout>;
}
