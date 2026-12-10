<?php
if (isset($_SERVER['REDIRECT_STATUS']) && $_SERVER['REDIRECT_STATUS'] === '403'
    && preg_match('~^/oahee$~i', parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH))) {
    http_response_code(200);
}
// Render shared static pages with paths that also work at the slashless home URL.
$base = rtrim(str_replace('\\', '/', dirname($_SERVER['SCRIPT_NAME'])), '/');
$requestPath = rtrim(parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH), '/');
$page = basename($requestPath);
$pages = ['shop', 'blog', 'reviews', 'contact', 'about', 'terms-and-conditions', 'privacy-policy', 'delivery-information', 'returns-refunds'];
$file = in_array($page, $pages, true) ? $page . '.html' : 'index.html';
$html = file_get_contents(__DIR__ . '/' . $file);
$html = preg_replace_callback('/\b(href|src)="([^"\r\n]*)"/', function ($match) use ($base) {
    $url = $match[2];
    if ($url === '' || preg_match('~^(?:[a-z][a-z0-9+.-]*:|/|#)~i', $url)) {
        return $match[0];
    }
    $url = preg_replace('~^\./~', '', $url);
    $url = $base . ($url === '' || $url[0] === '#' ? '' : '/') . $url;
    return $match[1] . '="' . htmlspecialchars($url, ENT_QUOTES, 'UTF-8') . '"';
}, $html);
echo $html;
