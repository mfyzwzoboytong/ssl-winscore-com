const siteConfig = {
  baseUrl: "https://ssl-winscore.com",
  siteName: "捷报比分",
  language: "zh-CN",
  defaultSection: "home"
};

const contentSections = [
  {
    id: "home",
    title: "首页推荐",
    tags: ["捷报比分", "实时比分", "赛事速递"],
    items: [
      { title: "今日焦点", url: "/focus", keywords: ["焦点", "热门比赛"] },
      { title: "最新战报", url: "/reports", keywords: ["战报", "赛果"] }
    ]
  },
  {
    id: "football",
    title: "足球专区",
    tags: ["足球", "五大联赛", "欧冠", "捷报比分"],
    items: [
      { title: "英超", url: "/football/premier-league", keywords: ["英超", "英格兰"] },
      { title: "西甲", url: "/football/la-liga", keywords: ["西甲", "西班牙"] },
      { title: "欧冠", url: "/football/champions-league", keywords: ["欧冠", "欧洲"] }
    ]
  },
  {
    id: "basketball",
    title: "篮球专区",
    tags: ["NBA", "CBA", "篮球", "捷报比分"],
    items: [
      { title: "NBA赛程", url: "/basketball/nba", keywords: ["NBA", "美国篮球"] },
      { title: "CBA战况", url: "/basketball/cba", keywords: ["CBA", "中国篮球"] }
    ]
  },
  {
    id: "esports",
    title: "电竞天地",
    tags: ["电竞", "英雄联盟", "DOTA2", "捷报比分"],
    items: [
      { title: "LPL赛事", url: "/esports/lpl", keywords: ["LPL", "英雄联盟"] },
      { title: "TI预选", url: "/esports/dota2", keywords: ["DOTA2", "国际邀请赛"] }
    ]
  }
];

function searchContent(queryText) {
  if (!queryText || queryText.trim() === "") {
    return [];
  }

  const lowerQuery = queryText.toLowerCase().trim();
  const results = [];

  for (const section of contentSections) {
    const sectionTagMatch = section.tags.some(tag =>
      tag.toLowerCase().includes(lowerQuery)
    );

    for (const item of section.items) {
      const titleMatch = item.title.toLowerCase().includes(lowerQuery);
      const urlMatch = item.url.toLowerCase().includes(lowerQuery);
      const keywordMatch = item.keywords.some(kw =>
        kw.toLowerCase().includes(lowerQuery)
      );

      if (titleMatch || urlMatch || keywordMatch || sectionTagMatch) {
        results.push({
          section: section.title,
          title: item.title,
          url: siteConfig.baseUrl + item.url,
          matchedKeywords: item.keywords.filter(kw =>
            kw.toLowerCase().includes(lowerQuery)
          )
        });
      }
    }
  }

  return results;
}

function getSectionByTag(tagName) {
  const normalizedTag = tagName.toLowerCase().trim();
  for (const section of contentSections) {
    const hasTag = section.tags.some(t => t.toLowerCase() === normalizedTag);
    if (hasTag) {
      return section;
    }
  }
  return null;
}

function getAllUniqueTags() {
  const tagSet = new Set();
  for (const section of contentSections) {
    for (const tag of section.tags) {
      tagSet.add(tag);
    }
  }
  return Array.from(tagSet);
}

export {
  siteConfig,
  contentSections,
  searchContent,
  getSectionByTag,
  getAllUniqueTags
};