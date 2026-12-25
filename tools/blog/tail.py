def words_of(b):
    k = b[0]
    if k in ("h2","h3","p","quote","note"): return len(b[1].split())
    if k == "lp": return len((b[1]+" "+b[2]).split())
    if k in ("ul","ol"): return sum(len((x if isinstance(x,str) else " ".join(x)).split()) for x in b[1])
    if k == "table": return len(" ".join(b[1]+[c for r in b[2] for c in r]).split())
    if k == "image": return len(b[3].split())
    if k == "cta": return len((b[1]+" "+b[2]).split())
    if k == "flow": return len((" ".join(b[1])+" "+b[2]).split())
    return 0
bw = sum(words_of(b) for b in body)
fw = sum(len((q+" "+a).split()) for q,a in faqs)
post["read"] = round((bw+fw)/200)
for q,a in faqs: print(len(a.split()), q)
print("body", bw, "faq", fw, "read", post["read"], "meta", len(post["metaDescription"]), "seo", len(post["seoTitle"]), "title", len(post["title"]), "excerpt", len(post["excerpt"]))
json.dump(post, open(OUT, "w"), ensure_ascii=False, indent=2)
