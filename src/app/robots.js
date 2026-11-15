// src/app/robots.js
import siteData from "@/data/site.json";

export default function robots() {
  return {
    rules: [
      {
        // 1. Core SEO (Googlebot, Bingbot) & General Users ko allow karna
        userAgent: '*', 
        allow: '/',
      },
      {
        // 2. AI Learning aur Scraping Bots ko strictly block karna
        userAgent: [
          'GPTBot',          // OpenAI (ChatGPT training)
          'ChatGPT-User',    // OpenAI Plugins
          'Google-Extended', // Google AI/Gemini training
          'CCBot',           // Common Crawl (Used by many LLMs)
          'ClaudeBot',       // Anthropic Claude
          'FacebookBot',     // Meta/Facebook AI
          'anthropic-ai',
          'cohere-ai',
          'OmgiliBot',       // Web scraping for AI
        ],
        disallow: '/',
      }
    ],
    sitemap: `${siteData.site.url}/sitemap.xml`,
  };
}