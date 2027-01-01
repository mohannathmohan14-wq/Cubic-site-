// Owner panel shell. The panel itself is rendered by owner.js after the
// existing /api/auth/session check, so no credentials or private data are
// embedded in this static file.
export function ownerLayout() {
  return `<!doctype html>
<html lang="en" data-theme="dark">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="theme-color" content="#090512">
<meta name="robots" content="noindex,nofollow,noarchive">
<meta name="color-scheme" content="dark light">
<title>Owner dashboard | Cubic</title>
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="icon" href="/favicon-16x16.png" sizes="16x16" type="image/png">
<link rel="icon" href="/favicon-32x32.png" sizes="32x32" type="image/png">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Inter:wght@400;500;600;700&family=Noto+Serif+Devanagari:wght@400;600&display=swap" media="print" onload="this.media='all'">
<noscript><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Inter:wght@400;500;600;700&family=Noto+Serif+Devanagari:wght@400;600&display=swap"></noscript>
<link rel="stylesheet" href="/theme.css">
<link rel="stylesheet" href="/owner.css">
</head>
<body class="owner-body">
<a class="skip-link" href="#owner-app">Skip to dashboard</a>
<div id="owner-app" class="owner-app" tabindex="-1">
  <main class="container owner-loading"><h1>Owner dashboard</h1><p>Checking your secure session…</p></main>
</div>
<noscript><main class="container section"><h1>JavaScript is required</h1><p>Please enable JavaScript to use the secure owner dashboard.</p></main></noscript>
<script src="/owner.js" defer></script>
</body>
</html>`;
}
