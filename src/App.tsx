import { Suspense, lazy } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { MainLayout } from './layouts/MainLayout';

const HomePage = lazy(() =>
  import('./pages/Home/HomePage').then((m) => ({ default: m.HomePage })),
);
const AboutPage = lazy(() =>
  import('./pages/About/AboutPage').then((m) => ({ default: m.AboutPage })),
);
const PoliticalJourneyPage = lazy(() =>
  import('./pages/PoliticalJourney/PoliticalJourneyPage').then((m) => ({
    default: m.PoliticalJourneyPage,
  })),
);
const NalgondaPage = lazy(() =>
  import('./pages/Nalgonda/NalgondaPage').then((m) => ({ default: m.NalgondaPage })),
);
const DevelopmentPage = lazy(() =>
  import('./pages/Development/DevelopmentPage').then((m) => ({
    default: m.DevelopmentPage,
  })),
);
const GovernmentOrdersPage = lazy(() =>
  import('./pages/GovernmentOrders/GovernmentOrdersPage').then((m) => ({
    default: m.GovernmentOrdersPage,
  })),
);
const GalleryPage = lazy(() =>
  import('./pages/Gallery/GalleryPage').then((m) => ({ default: m.GalleryPage })),
);
const NewsPage = lazy(() =>
  import('./pages/News/NewsPage').then((m) => ({ default: m.NewsPage })),
);
const VideosPage = lazy(() =>
  import('./pages/Videos/VideosPage').then((m) => ({ default: m.VideosPage })),
);
const ContactPage = lazy(() =>
  import('./pages/Contact/ContactPage').then((m) => ({ default: m.ContactPage })),
);
const DisclaimerPage = lazy(() =>
  import('./pages/Disclaimer/DisclaimerPage').then((m) => ({ default: m.DisclaimerPage })),
);
const DeveloperPage = lazy(() =>
  import('./pages/Developer/DeveloperPage').then((m) => ({ default: m.DeveloperPage })),
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFound/NotFoundPage').then((m) => ({ default: m.NotFoundPage })),
);

function RouteFallback() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center px-4">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
    </div>
  );
}

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <MainLayout>
          <Suspense fallback={<RouteFallback />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/political-journey" element={<PoliticalJourneyPage />} />
              <Route path="/nalgonda" element={<NalgondaPage />} />
              <Route path="/development" element={<DevelopmentPage />} />
              <Route path="/government-orders" element={<GovernmentOrdersPage />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/news" element={<NewsPage />} />
              <Route path="/videos" element={<VideosPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/disclaimer" element={<DisclaimerPage />} />
              <Route path="/developer" element={<DeveloperPage />} />
              <Route path="/venkat-asrith-konam" element={<DeveloperPage />} />
              <Route path="/404" element={<NotFoundPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </MainLayout>
      </BrowserRouter>
    </HelmetProvider>
  );
}
