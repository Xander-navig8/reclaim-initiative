from firecrawl import Firecrawl
import json

app = Firecrawl(api_key="fc-83c4003c1bc64648812664b885a04284")

print("🚀 Starting full crawl of The Reclaim Initiative...")

result = app.crawl(
    "https://thereclaiminitiative.org",
    limit=3000
)

print("✅ Crawl completed!")
print(f"Total pages scraped: {len(getattr(result, 'data', []))}")

# Save JSON
with open("reclaim_initiative_full.json", "w", encoding="utf-8") as f:
    json.dump(result.dict() if hasattr(result, 'dict') else result, f, indent=2, ensure_ascii=False)

# Save readable Markdown
with open("reclaim_initiative_full.md", "w", encoding="utf-8") as f:
    for doc in getattr(result, 'data', []):
        f.write(f"\n\n---\n\n**URL:** {getattr(doc, 'url', 'N/A')}\n\n")
        f.write(getattr(doc, 'markdown', getattr(doc, 'content', '')))

print("💾 Saved files:")
print("   → reclaim_initiative_full.json")
print("   → reclaim_initiative_full.md")
