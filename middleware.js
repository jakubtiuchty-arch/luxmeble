/**
 * Blokada całej strony po likwidacji firmy.
 *
 * Vercel uruchamia ten plik przed każdym żądaniem, więc każdy adres, także api/
 * (formularz, boty Telegrama, cron), dostaje tę samą stronę bez nazwy i logo.
 * Kod 410 i noindex mówią wyszukiwarkom, że stare podstrony mają zniknąć z wyników.
 *
 * Odblokowanie: usunąć ten plik i wdrożyć.
 */
const STRONA = `<!DOCTYPE html>
<html lang="pl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="robots" content="noindex">
    <title>Strona niedostępna</title>
    <link rel="icon" href="data:,">
    <style>
        html { height: 100%; }
        body {
            min-height: 100%;
            margin: 0;
            padding: 0 16px;
            display: flex;
            align-items: center;
            justify-content: center;
            background: #FAFAFA;
            color: #333333;
            font: 400 18px/1.5 -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
            text-align: center;
        }
        h1 { margin: 0; font-size: 1.25rem; font-weight: 500; }
    </style>
</head>
<body>
    <h1>Strona jest niedostępna</h1>
</body>
</html>
`;

export default function middleware() {
    return new Response(STRONA, {
        status: 410,
        headers: {
            'Content-Type': 'text/html; charset=utf-8',
            'X-Robots-Tag': 'noindex',
            'Cache-Control': 'no-store',
        },
    });
}
