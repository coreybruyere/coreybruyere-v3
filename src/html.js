import React from 'react'
import PropTypes from 'prop-types'

const noFlashScript = `
(function() {
  var storageKey = 'darkMode';
  var classNameDark = 'dark-mode';
  var classNameLight = 'light-mode';
  function setClass(darkMode) {
    document.body.classList.add(darkMode ? classNameDark : classNameLight);
    document.body.classList.remove(darkMode ? classNameLight : classNameDark);
  }
  var preferDarkQuery = '(prefers-color-scheme: dark)';
  var mql = window.matchMedia(preferDarkQuery);
  var supportsColorSchemeQuery = mql.media === preferDarkQuery;
  var stored = null;
  try { stored = localStorage.getItem(storageKey); } catch (err) {}
  if (stored !== null) {
    try { setClass(JSON.parse(stored)); } catch (err) {}
  } else if (supportsColorSchemeQuery) {
    setClass(mql.matches);
    try { localStorage.setItem(storageKey, mql.matches); } catch (err) {}
  }
})();
`

export default function HTML(props) {
  return (
    <html lang="en" {...props.htmlAttributes}>
      <head>
        <meta charSet="utf-8" />
        <meta httpEquiv="x-ua-compatible" content="ie=edge" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, shrink-to-fit=no"
        />

        {props.headComponents}
      </head>
      <body {...props.bodyAttributes}>
        {/* Set the color mode class before first paint to avoid a light-mode
            flash. Mirrors use-dark-mode's noflash.js. */}
        <script dangerouslySetInnerHTML={{ __html: noFlashScript }} />
        {props.preBodyComponents}
        <div
          key={`body`}
          id="___gatsby"
          dangerouslySetInnerHTML={{ __html: props.body }}
        />
        {props.postBodyComponents}
      </body>
    </html>
  )
}

HTML.propTypes = {
  htmlAttributes: PropTypes.object,
  headComponents: PropTypes.array,
  bodyAttributes: PropTypes.object,
  preBodyComponents: PropTypes.array,
  body: PropTypes.string,
  postBodyComponents: PropTypes.array,
}
