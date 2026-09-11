<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0" 
  xmlns:html="http://www.w3.org/TR/REC-html40"
  xmlns:sitemap="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
  <xsl:output method="html" version="1.0" encoding="UTF-8" indent="yes"/>
  <xsl:template match="/">
    <html xmlns="http://www.w3.org/1999/xhtml" lang="en">
      <head>
        <title>XML Sitemap | Yaadon Ka Karwaan — Evergreen Retro Hindi Radio</title>
        <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="robots" content="index, follow" />
        <style type="text/css">
          :root {
            --bg-canvas: #09090b;
            --bg-card: #18181b;
            --border-color: #27272a;
            --text-primary: #f4f4f5;
            --text-secondary: #a1a1aa;
            --accent-gold: #f59e0b;
            --accent-amber: #fbbf24;
            --badge-bg: #27272a;
          }
          * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
          }
          body {
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, "Open Sans", "Helvetica Neue", sans-serif;
            background-color: var(--bg-canvas);
            color: var(--text-primary);
            font-size: 14px;
            line-height: 1.6;
            padding: 24px 16px;
          }
          .container {
            max-width: 1040px;
            margin: 0 auto;
          }
          .header {
            background: linear-gradient(135deg, #18181b 0%, #27272a 100%);
            border: 1px solid #3f3f46;
            border-radius: 12px;
            padding: 28px 24px;
            margin-bottom: 24px;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.4);
          }
          .header-top {
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 16px;
          }
          h1 {
            font-size: 22px;
            font-weight: 700;
            color: #ffffff;
            display: flex;
            align-items: center;
            gap: 10px;
          }
          h1 span.icon {
            color: var(--accent-gold);
            font-size: 24px;
          }
          .tagline {
            color: var(--text-secondary);
            font-size: 14px;
            margin-top: 8px;
            max-width: 720px;
          }
          .badge-count {
            display: inline-block;
            background-color: rgba(245, 158, 11, 0.15);
            color: var(--accent-amber);
            border: 1px solid rgba(245, 158, 11, 0.3);
            padding: 6px 14px;
            border-radius: 20px;
            font-size: 13px;
            font-weight: 600;
          }
          .table-wrapper {
            background: var(--bg-card);
            border: 1px solid var(--border-color);
            border-radius: 12px;
            overflow-x: auto;
            box-shadow: 0 2px 12px rgba(0, 0, 0, 0.25);
          }
          table {
            width: 100%;
            border-collapse: collapse;
            text-align: left;
          }
          th {
            background-color: #202024;
            color: #d4d4d8;
            font-weight: 600;
            font-size: 12px;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            padding: 14px 16px;
            border-bottom: 1px solid var(--border-color);
          }
          td {
            padding: 14px 16px;
            border-bottom: 1px solid var(--border-color);
            color: var(--text-secondary);
            font-size: 13px;
          }
          tr:last-child td {
            border-bottom: none;
          }
          tr:hover td {
            background-color: rgba(255, 255, 255, 0.03);
          }
          td.url-cell a {
            color: #60a5fa;
            text-decoration: none;
            word-break: break-all;
            transition: color 0.15s ease;
          }
          td.url-cell a:hover {
            color: #93c5fd;
            text-decoration: underline;
          }
          .priority-badge {
            display: inline-block;
            background-color: var(--badge-bg);
            color: var(--accent-amber);
            font-weight: 600;
            padding: 2px 8px;
            border-radius: 4px;
            font-size: 12px;
          }
          .footer {
            margin-top: 24px;
            text-align: center;
            font-size: 12px;
            color: #71717a;
          }
          .footer a {
            color: #a1a1aa;
            text-decoration: none;
          }
          .footer a:hover {
            text-decoration: underline;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <div class="header-top">
              <div>
                <h1><span class="icon">&#9835;</span> Yaadon Ka Karwaan XML Sitemap</h1>
                <p class="tagline">Authoritative XML Sitemap for Yaadon Ka Karwaan (यादों का कारवाँ) — 570+ nostalgic Hindi songs across 6 golden eras (1950s–2000s). Indexed for search engines and discovery.</p>
              </div>
              <div class="badge-count">
                Total URLs: <xsl:value-of select="count(sitemap:urlset/sitemap:url)"/>
              </div>
            </div>
          </div>

          <div class="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th style="width: 50px;">#</th>
                  <th>URL</th>
                  <th style="width: 110px;">Priority</th>
                  <th style="width: 130px;">Change Freq</th>
                  <th style="width: 140px;">Last Modified</th>
                </tr>
              </thead>
              <tbody>
                <xsl:for-each select="sitemap:urlset/sitemap:url">
                  <tr>
                    <td><xsl:value-of select="position()"/></td>
                    <td class="url-cell">
                      <a href="{sitemap:loc}">
                        <xsl:value-of select="sitemap:loc"/>
                      </a>
                    </td>
                    <td>
                      <span class="priority-badge">
                        <xsl:value-of select="sitemap:priority"/>
                      </span>
                    </td>
                    <td>
                      <xsl:value-of select="sitemap:changefreq"/>
                    </td>
                    <td>
                      <xsl:value-of select="sitemap:lastmod"/>
                    </td>
                  </tr>
                </xsl:for-each>
              </tbody>
            </table>
          </div>

          <div class="footer">
            <p>Yaadon Ka Karwaan &#8226; <a href="https://yaadon-ka-karwaan.online/">yaadon-ka-karwaan.online</a> &#8226; Evergreen Retro Hindi Radio</p>
          </div>
        </div>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
