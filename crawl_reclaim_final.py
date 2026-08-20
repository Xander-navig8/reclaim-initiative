from firecrawl import Firecrawl
import json
import time

app = Firecrawl(api_key="fc-83c4003c1bc64648812664b885a04284")

print("🚀 Starting crawl of The Reclaim Initiative...")

# Start the crawl
crawl_result = app.crawl(
    "https://thereclaiminitiative.org",
    limit=3000
)

print("Crawl job started. Waiting for completion...")

# Poll for completion
while True:
    status = app.get_crawl_status(crawl_result.id)   # Fixed: use .id instead of ['id']
    if status['status'] == 'completed':
        print("✅ Crawl completed!")
        break
    elif status['status'] == 'failed':
        print("❌ Crawl failed")
        break
    time.sleep(5)
    print(f"Still working... ({status.get('completed', 0)}/{status.get('total', 0)})")

# Save the full results
with open("reclaim_initiative_full.json", "w", encoding="utf-8") as f:
    json.dump(status, f, indent=2, ensure_ascii=False)

print("💾 Full data saved to reclaim_initiative_full.json")
print(f"Total pages: {status.get('completed', 0)}")
