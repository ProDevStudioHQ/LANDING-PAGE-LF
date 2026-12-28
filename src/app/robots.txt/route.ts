import { SITE_URL } from "@/lib/schema";

// robots.txt, generated from code (replaces the static public/robots.txt).
//
// A route handler rather than app/robots.ts: the MetadataRoute.Robots format
// cannot express the Cloudflare "Content-Signal" line, which is this site's
// only "index me, do not train on me" signal.
export const dynamic = "force-static";

const ROBOTS = `# Content-Signal below is Cloudflare's Content Signals Policy, not a typo.
# Semrush Site Audit reports it as "Invalid robots.txt format" because its
# parser only knows the four RFC 9309 fields. Keep it anyway: RFC 9309 §2.2
# requires crawlers to ignore lines they do not recognise, so it cannot break a
# rule, and it is the only thing on this site expressing "index me, do not train
# on me" — which is the entire point of the allow/deny split further down. The
# audit error is a false positive; do not "fix" it by deleting this line.
User-agent: *
Content-Signal: search=yes,ai-train=no
Allow: /
Allow: /api/public/
Disallow: /api/
Disallow: /admin/

# AI SEARCH / RETRIEVAL — allowed (citations in ChatGPT, Claude, Perplexity,
# Google AI Overviews). A crawler that finds a group with its own name ignores
# the * group, so the site rules and the Content-Signal are repeated here.
User-agent: GPTBot
User-agent: OAI-SearchBot
User-agent: ClaudeBot
User-agent: PerplexityBot
User-agent: Google-Extended
Content-Signal: search=yes,ai-train=no
Allow: /
Allow: /api/public/
Disallow: /api/
Disallow: /admin/

# TRAINING-ONLY / SCRAPER BOTS — keep blocked
User-agent: CCBot
Disallow: /
User-agent: Bytespider
Disallow: /
User-agent: Amazonbot
Disallow: /
User-agent: meta-externalagent
Disallow: /
User-agent: Applebot-Extended
Disallow: /

# Site rules: keep one User-agent: * group. A path rule changed there must be
# changed in the AI search group too.

Sitemap: ${SITE_URL}/sitemap.xml
`;

export function GET() {
  return new Response(ROBOTS, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
