import { createContext, useContext, useState, useEffect } from "react";

const DataContext = createContext(undefined);

const INITIAL_CATEGORIES = [
  {
    id: "1",
    name: "Technology",
    slug: "technology",
    description: "Latest tech news and updates",
    articleCount: 2,
  },
  {
    id: "2",
    name: "Politics",
    slug: "politics",
    description: "Political news and analysis",
    articleCount: 1,
  },
  {
    id: "3",
    name: "Sports",
    slug: "sports",
    description: "Sports coverage and highlights",
    articleCount: 0,
  },
  {
    id: "4",
    name: "Entertainment",
    slug: "entertainment",
    description: "Entertainment and celebrity news",
    articleCount: 0,
  },
];

const INITIAL_ARTICLES = [
  {
    id: "1",
    title: "The Future of AI in Journalism",
    slug: "future-of-ai-journalism",
    excerpt:
      "Exploring how artificial intelligence is transforming newsrooms worldwide.",
    content:
      "Artificial intelligence is rapidly changing how newsrooms operate. From automated content generation to personalized news feeds, AI is reshaping journalism in unprecedented ways.\n\nMany news organizations are now using AI to analyze large datasets, identify trending stories, and even write basic news reports. This technology is helping journalists focus on more complex investigative work while AI handles routine tasks.\n\nHowever, this transformation also raises important questions about the future of journalism jobs and the ethical implications of machine-generated content.",
    categoryId: "1",
    authorId: "2",
    authorName: "John Writer",
    status: "published",
    featuredImage: null,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "2",
    title: "New Climate Policy Announced",
    slug: "new-climate-policy",
    excerpt: "Government unveils ambitious new climate targets for 2030.",
    content:
      "In a landmark announcement today, the government unveiled its most ambitious climate policy to date, setting aggressive targets for carbon reduction by 2030.\n\nThe new policy includes significant investments in renewable energy, electric vehicle infrastructure, and green building standards. Environmental groups have cautiously welcomed the announcement, while industry leaders express concerns about implementation costs.\n\nThe policy is expected to create millions of new jobs in the clean energy sector while phasing out traditional fossil fuel industries over the next decade.",
    categoryId: "2",
    authorId: "1",
    authorName: "Admin User",
    status: "published",
    featuredImage: null,
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    updatedAt: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: "3",
    title: "Tech Giants Report Record Earnings",
    slug: "tech-giants-earnings",
    excerpt: "Major technology companies exceed analyst expectations in Q4.",
    content:
      "The world's largest technology companies have reported record-breaking earnings for the fourth quarter, exceeding analyst expectations across the board.\n\nDriven by increased cloud computing demand and strong advertising revenue, tech giants have shown remarkable resilience despite economic headwinds. The results have boosted investor confidence in the technology sector.\n\nAnalysts predict continued growth in 2024, particularly in artificial intelligence and machine learning segments.",
    categoryId: "1",
    authorId: "2",
    authorName: "John Writer",
    status: "draft",
    featuredImage: null,
    createdAt: new Date(Date.now() - 172800000).toISOString(),
    updatedAt: new Date(Date.now() - 172800000).toISOString(),
  },
];

const INITIAL_WRITERS = [
  {
    id: "2",
    name: "John Writer",
    email: "writer@newsportal.com",
    bio: "Technology and science journalist with 10 years of experience.",
    articleCount: 2,
    joinedAt: "2023-01-15T00:00:00.000Z",
  },
  {
    id: "3",
    name: "Sarah Editor",
    email: "sarah@newsportal.com",
    bio: "Political correspondent covering national and international affairs.",
    articleCount: 0,
    joinedAt: "2023-03-20T00:00:00.000Z",
  },
];

function DataProvider({ children }) {
  const [articles, setArticles] = useState(() => {
    const saved = localStorage.getItem("articles");
    return saved ? JSON.parse(saved) : INITIAL_ARTICLES;
  });

  const [categories, setCategories] = useState(() => {
    const saved = localStorage.getItem("categories");
    return saved ? JSON.parse(saved) : INITIAL_CATEGORIES;
  });

  const [writers, setWriters] = useState(() => {
    const saved = localStorage.getItem("writers");
    return saved ? JSON.parse(saved) : INITIAL_WRITERS;
  });

  const [logs, setLogs] = useState(() => {
    const saved = localStorage.getItem("logs");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("articles", JSON.stringify(articles));
  }, [articles]);

  useEffect(() => {
    localStorage.setItem("categories", JSON.stringify(categories));
  }, [categories]);

  useEffect(() => {
    localStorage.setItem("writers", JSON.stringify(writers));
  }, [writers]);

  useEffect(() => {
    localStorage.setItem("logs", JSON.stringify(logs));
  }, [logs]);

  const addLog = (action, message, user) => {
    const newLog = {
      id: Date.now().toString(),
      action,
      message,
      userId: user?.id || "system",
      userName: user?.name || "System",
      timestamp: new Date().toISOString(),
    };
    setLogs((prev) => [newLog, ...prev.slice(0, 99)]);
  };

  const addArticle = (article, user) => {
    const newArticle = {
      ...article,
      id: Date.now().toString(),
      authorId: user.id,
      authorName: user.name,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setArticles((prev) => [...prev, newArticle]);
    updateCategoryCount(article.categoryId, 1);
    updateWriterArticleCount(user.id, 1);
    addLog("create", `Created article "${article.title}"`, user);
    return newArticle;
  };

  const updateArticle = (id, updates, user) => {
    setArticles((prev) =>
      prev.map((a) => {
        if (a.id === id) {
          if (updates.categoryId !== a.categoryId) {
            updateCategoryCount(a.categoryId, -1);
            updateCategoryCount(updates.categoryId, 1);
          }
          return { ...a, ...updates, updatedAt: new Date().toISOString() };
        }
        return a;
      }),
    );
    addLog("update", `Updated article "${updates.title || id}"`, user);
  };

  const deleteArticle = (id, user) => {
    const article = articles.find((a) => a.id === id);
    if (article) {
      setArticles((prev) => prev.filter((a) => a.id !== id));
      updateCategoryCount(article.categoryId, -1);
      updateWriterArticleCount(article.authorId, -1);
      addLog("delete", `Deleted article "${article.title}"`, user);
    }
  };

  const getArticleById = (id) => {
    return articles.find((a) => a.id === id);
  };

  const updateCategoryCount = (categoryId, delta) => {
    setCategories((prev) =>
      prev.map((c) =>
        c.id === categoryId
          ? { ...c, articleCount: Math.max(0, c.articleCount + delta) }
          : c,
      ),
    );
  };

  const updateWriterArticleCount = (writerId, delta) => {
    setWriters((prev) =>
      prev.map((w) =>
        w.id === writerId
          ? { ...w, articleCount: Math.max(0, w.articleCount + delta) }
          : w,
      ),
    );
  };

  const addCategory = (category, user) => {
    const newCategory = {
      ...category,
      id: Date.now().toString(),
      articleCount: 0,
    };
    setCategories((prev) => [...prev, newCategory]);
    addLog("create", `Created category "${category.name}"`, user);
    return newCategory;
  };

  const updateCategory = (id, updates, user) => {
    setCategories((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...updates } : c)),
    );
    addLog("update", `Updated category "${updates.name || id}"`, user);
  };

  const deleteCategory = (id, user) => {
    const category = categories.find((c) => c.id === id);
    if (category) {
      setCategories((prev) => prev.filter((c) => c.id !== id));
      addLog("delete", `Deleted category "${category.name}"`, user);
    }
  };

  const addWriter = (writer, user) => {
    const newWriter = {
      ...writer,
      id: Date.now().toString(),
      articleCount: 0,
      joinedAt: new Date().toISOString(),
    };
    setWriters((prev) => [...prev, newWriter]);
    addLog("create", `Added writer "${writer.name}"`, user);
    return newWriter;
  };

  const updateWriter = (id, updates, user) => {
    setWriters((prev) =>
      prev.map((w) => (w.id === id ? { ...w, ...updates } : w)),
    );
    addLog("update", `Updated writer "${updates.name || id}"`, user);
  };

  const deleteWriter = (id, user) => {
    const writer = writers.find((w) => w.id === id);
    if (writer) {
      setWriters((prev) => prev.filter((w) => w.id !== id));
      addLog("delete", `Deleted writer "${writer.name}"`, user);
    }
  };

  const stats = {
    totalArticles: articles.length,
    publishedArticles: articles.filter((a) => a.status === "published").length,
    draftArticles: articles.filter((a) => a.status === "draft").length,
    totalCategories: categories.length,
    totalWriters: writers.length,
  };

  return (
    <DataContext.Provider
      value={{
        articles,
        categories,
        writers,
        logs,
        stats,
        addLog,
        addArticle,
        updateArticle,
        deleteArticle,
        getArticleById,
        addCategory,
        updateCategory,
        deleteCategory,
        addWriter,
        updateWriter,
        deleteWriter,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

function useData() {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error("useData must be used within a DataProvider");
  }
  return context;
}

export { DataProvider, useData };
