import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

function cleanText(html: string): string {
  return html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractKeywords(title: string, content: string, category: string): string[] {
  const text = `${title} ${title} ${category} ${cleanText(content)}`.toLowerCase();
  
  // Stop words to exclude
  const stopWords = new Set([
    'the', 'is', 'at', 'which', 'on', 'and', 'a', 'an', 'in', 'to', 'for', 'of', 'with', 'as',
    'by', 'that', 'this', 'it', 'from', 'or', 'are', 'was', 'were', 'be', 'been', 'being', 'have',
    'has', 'had', 'do', 'does', 'did', 'but', 'not', 'can', 'could', 'will', 'would', 'should',
    'our', 'we', 'you', 'your', 'their', 'they', 'them', 'these', 'those', 'also', 'more', 'how',
    'what', 'when', 'where', 'why', 'who', 'about', 'into', 'than', 'over', 'after', 'before'
  ]);

  const words = text
    .replace(/[^\w\s-]/g, '')
    .split(/\s+/)
    .filter((w) => w.length > 2 && !stopWords.has(w));

  // Word frequency
  const freq: Record<string, number> = {};
  for (const word of words) {
    freq[word] = (freq[word] || 0) + 1;
  }

  // Common high-value tech/agency keywords to prioritize if present
  const techTerms = [
    'nextjs', 'react', 'typescript', 'software', 'engineering', 'saas', 'development',
    'architecture', 'frontend', 'backend', 'fullstack', 'api', 'cloud', 'mongodb', 'performance',
    'design', 'uiux', 'database', 'ai', 'automation', 'devops', 'scalability', 'mobile', 'web'
  ];

  const sortedKeywords = Object.entries(freq)
    .sort((a, b) => {
      const aBonus = techTerms.includes(a[0]) ? 3 : 0;
      const bBonus = techTerms.includes(b[0]) ? 3 : 0;
      return (b[1] + bBonus) - (a[1] + aBonus);
    })
    .map(([w]) => w)
    .slice(0, 10);

  // Add specific composite phrases
  const phrases: string[] = [];
  if (category) phrases.push(`${category.toLowerCase()} development`);
  phrases.push('code minerals', 'software engineering');

  const combined = Array.from(new Set([...sortedKeywords, ...phrases]));
  return combined.slice(0, 8);
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { title = '', content = '', excerpt = '', category = 'Engineering' } = body;

    if (!title && !content) {
      return NextResponse.json(
        { success: false, message: 'Please provide at least a title or some article content.' },
        { status: 400 }
      );
    }

    const cleanContent = cleanText(content);

    // 1. Try Gemini API if GEMINI_API_KEY is present
    const geminiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_GEMINI_API_KEY;
    if (geminiKey) {
      try {
        const prompt = `You are a world-class SEO specialist for Code Minerals, a premier software engineering and web agency.
Analyze this article:
Title: "${title}"
Category: "${category}"
Excerpt: "${excerpt}"
Content snippet: "${cleanContent.slice(0, 1500)}"

Return STRICTLY valid JSON with no markdown formatting:
{
  "metaTitle": "Compelling SEO title under 60 characters with high-CTR keyword hook",
  "metaDescription": "Engaging search description under 155 characters that triggers clicks",
  "keywords": "comma separated top 8 high-intent search keywords"
}`;

        const apiRes = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${geminiKey}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{ parts: [{ text: prompt }] }],
            }),
          }
        );
        const data = await apiRes.json();
        const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
        const cleanedJson = rawText.replace(/```json/g, '').replace(/```/g, '').trim();
        const parsed = JSON.parse(cleanedJson);

        if (parsed.metaTitle && parsed.metaDescription && parsed.keywords) {
          return NextResponse.json({
            success: true,
            source: 'ai-gemini',
            data: {
              metaTitle: parsed.metaTitle.slice(0, 65),
              metaDescription: parsed.metaDescription.slice(0, 160),
              keywords: parsed.keywords,
            },
          });
        }
      } catch (geminiErr) {
        console.warn('[SEO-HELPER] Gemini generation failed, falling back to heuristic engine:', geminiErr);
      }
    }

    // 2. High-performance Heuristic & NLP Engine (Fast, Deterministic & 100% Offline-safe)
    const keywordsList = extractKeywords(title, cleanContent, category);
    const keywordsStr = keywordsList.join(', ');

    // Meta Title formulation (Max 60 chars)
    let metaTitle = title.trim();
    if (metaTitle.length <= 42) {
      metaTitle = `${metaTitle} | Code Minerals`;
    }
    if (metaTitle.length > 60) {
      metaTitle = metaTitle.slice(0, 57) + '...';
    }

    // Meta Description formulation (Max 155 chars)
    let metaDescription = excerpt.trim();
    if (!metaDescription && cleanContent) {
      metaDescription = cleanContent.slice(0, 150);
    }
    if (metaDescription.length > 155) {
      metaDescription = metaDescription.slice(0, 152) + '...';
    }
    if (metaDescription.length < 80 && metaDescription) {
      metaDescription = `${metaDescription} Learn best practices and architectural patterns from Code Minerals.`;
      if (metaDescription.length > 155) {
        metaDescription = metaDescription.slice(0, 152) + '...';
      }
    }

    return NextResponse.json({
      success: true,
      source: 'heuristic-engine',
      data: {
        metaTitle,
        metaDescription,
        keywords: keywordsStr,
      },
    });
  } catch (error) {
    console.error('[API/ADMIN/BLOGS/SEO-HELPER] Error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to generate SEO suggestions' },
      { status: 500 }
    );
  }
}
