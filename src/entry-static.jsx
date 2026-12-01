import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import App from './App';

export function renderPage(location, basename) {
  return renderToString(
    <StaticRouter location={location} basename={basename}>
      <MotionConfig reducedMotion="user">
        <App />
      </MotionConfig>
    </StaticRouter>,
  );
}
