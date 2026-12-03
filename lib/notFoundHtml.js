/** HTML 404 for unknown public pages. No "NOT_FOUND" token: that string was the old plain-text body. */
export function notFoundHtml() {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Page not found · OpenExam Hub</title>
  <meta name="robots" content="noindex">
  <link rel="canonical" href="https://openexamhub.org/">
  <style>
    body { margin: 0; background: #F7F5F0; color: #1A1714; font: 17px/1.6 system-ui, sans-serif; }
    main { max-width: 40rem; margin: 0 auto; padding: 4rem 1.25rem; }
    h1 { font-size: 2.4rem; line-height: 1.1; margin: 0 0 1rem; }
    a { color: #C2410C; }
    ul { padding-left: 1.2rem; }
  </style>
</head>
<body>
  <main>
    <h1>This page is not on OpenExam Hub.</h1>
    <p>The address does not match a guide, a study plan, a tool or a blog post. Try one of these:</p>
    <ul>
      <li><a href="/exams">Exams</a></li>
      <li><a href="/study-plans">Study plans</a></li>
      <li><a href="/tools">Tools</a></li>
      <li><a href="/blog">Blog</a></li>
      <li><a href="/about">About</a></li>
      <li><a href="/contact">Contact</a></li>
      <li><a href="/privacy">Privacy</a></li>
      <li><a href="/terms">Terms</a></li>
    </ul>
  </main>
</body>
</html>
`;
}
