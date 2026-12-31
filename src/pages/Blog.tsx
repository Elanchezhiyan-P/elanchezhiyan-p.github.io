import React, { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Calendar, ExternalLink, Clock, Search, X } from "lucide-react";
import {
  getCachedBlogData,
  fetchBlogPosts,
  type BlogPost,
} from "@/utils/blogService";
import { trackBlogClick } from "@/utils/analytics";
import { OfferCTA } from "@/components/OfferCTA";
import { articles, readTime } from "@/data/articles";

const SITE_SOURCE = "This site";

/** Articles written here. They need no request, so they show at once. */
const siteArticles: BlogPost[] = articles.map((article, index) => ({
  // Negative, so they never clash with the Medium ids.
  id: -(index + 1),
  title: article.title,
  excerpt: article.summary,
  date: article.date,
  readTime: readTime(article),
  author: "Elanchezhiyan P",
  tags: article.tags,
  image: article.image,
  isLatest: false,
  source: SITE_SOURCE,
  url: `/blog/${article.slug}/`,
  views: "",
}));

/** A link to an article: same tab for this site, a new one for Medium. */
const PostLink = React.forwardRef<HTMLAnchorElement, React.AnchorHTMLAttributes<HTMLAnchorElement> & { post: BlogPost }>(
  ({ post, ...props }, ref) =>
    post.source === SITE_SOURCE ? (
      <Link ref={ref} to={post.url} {...props} />
    ) : (
      <a ref={ref} href={post.url} target="_blank" rel="noopener noreferrer" {...props} />
    ),
);
PostLink.displayName = "PostLink";

const Blog: React.FC = () => {
  const [hoveredPost, setHoveredPost] = useState<number | null>(null);
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [mediumLink, setMediumLink] = useState<string>();
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const loadBlogPosts = async () => {
      setIsLoading(true);
      
      // First, try to load from cache for instant display
      const cached = getCachedBlogData();
      if (cached) {
        setBlogPosts(cached.posts);
        setMediumLink(cached.mediumLink);
        setIsLoading(false);
        
        // Fetch fresh data in the background
        try {
          const { posts, mediumLink: link } = await fetchBlogPosts();
          setBlogPosts(posts);
          setMediumLink(link);
        } catch (error) {
          // If fetch fails, keep using cached data
          console.error("Failed to refresh blog posts:", error);
        }
      } else {
        // No cache available, fetch fresh data
        try {
          const { posts, mediumLink: link } = await fetchBlogPosts();
          setBlogPosts(posts);
          setMediumLink(link);
        } catch (error) {
          console.error("Failed to fetch blog posts:", error);
        } finally {
          setIsLoading(false);
        }
      }
    };

    loadBlogPosts();
  }, []);

  const getSourceBadgeColor = (source: string) => {
    switch (source) {
      case "Medium":
        return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400";
      case "Dev.to":
        return "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400";
      case "Hashnode":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400";
    }
  };

  // An article imported into Medium comes back through the feed, so keep only the copy written here.
  const sameTitle = (title: string) => title.toLowerCase().replace(/[^a-z0-9]/g, "");
  const siteTitles = new Set(siteArticles.map((post) => sameTitle(post.title)));
  const mediumPosts = blogPosts.filter((post) => !siteTitles.has(sameTitle(post.title)));

  const allPosts = [...siteArticles, ...mediumPosts].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
  const latestPost = allPosts[0];

  const query = search.trim().toLowerCase();
  // The latest article has its own section, so the full list leaves it out; a search covers every article.
  const searchedPosts = query
    ? allPosts.filter(
        (post) =>
          [post.title, post.excerpt, ...post.tags].some((field) =>
            field.toLowerCase().includes(query)
          )
      )
    : allPosts.slice(1);

  // Shared by the loading and loaded views, so the heading never waits for Medium.
  const pageHead = (
    <Helmet>
      <title>Blog - Elanchezhiyan P | Articles & Insights</title>
      <meta
        name="description"
        content="Read articles and insights from Elanchezhiyan P on .NET development, Azure cloud architecture, software engineering best practices, and modern web technologies."
      />
      <meta
        name="keywords"
        content="Elanchezhiyan P Blog, .NET Articles, Azure Tutorials, Software Development Blog, Cloud Architecture, Programming Insights"
      />
      <meta
        property="og:title"
        content="Blog - Elanchezhiyan P | Articles & Insights"
      />
      <meta
        property="og:description"
        content="Insights, tutorials, and thoughts on .NET development, cloud architecture, and software engineering best practices."
      />
      <meta property="og:type" content="website" />
      <link rel="canonical" href="https://codebyelan.in/blog/" />
    </Helmet>
  );

  const pageHeader = (
    <section className="text-center mb-10 md:mb-16">
      <h1 className="text-3xl md:text-4xl font-bold mb-3 md:mb-4">
        Blog & Articles
      </h1>
      <p className="text-base md:text-xl text-muted-foreground max-w-3xl mx-auto">
        Insights, tutorials, and thoughts on .NET development, cloud
        architecture, and software engineering best practices.
      </p>
    </section>
  );

  return (
    <>
      {pageHead}
      <div className="pt-14 md:pt-20 pb-10">
        <div className="max-w-6xl mx-auto px-2 sm:px-6 lg:px-8">
        {pageHeader}

        {/* Stats */}
        <section className="mb-8 md:mb-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            <Card className="text-center">
              <CardContent className="p-3 md:p-4">
                <div className="text-xl md:text-2xl font-bold text-blue-600 mb-1">
                  {allPosts.length}+
                </div>
                <p className="text-xs md:text-sm text-muted-foreground">
                  Articles Published
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-3 md:p-4">
                <div className="text-xl md:text-2xl font-bold text-green-600 mb-1">
                  ~15k+
                </div>
                <p className="text-xs md:text-sm text-muted-foreground">
                  Total Views
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-3 md:p-4">
                <div className="text-xl md:text-2xl font-bold text-purple-600 mb-1">
                  10+
                </div>
                <p className="text-xs md:text-sm text-muted-foreground">
                  Followers
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-3 md:p-4">
                <div className="text-xl md:text-2xl font-bold text-orange-600 mb-1">
                  2
                </div>
                <p className="text-xs md:text-sm text-muted-foreground">
                  Platforms
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Featured Post */}
        {latestPost && (
          <section className="mb-10 md:mb-16">
            <h2 className="text-xl md:text-2xl font-bold mb-5 md:mb-8">
              Latest Article
            </h2>
            <Card className="group overflow-hidden hover:shadow-2xl transition-all duration-500 relative">
              <div className="absolute top-4 right-4 z-10">
                <Badge className="bg-red-700 text-white shadow-lg">
                  Latest
                </Badge>
              </div>
              <div className="flex flex-col md:flex-row">
                {/* Image */}
                <div className="w-full md:w-1/2 relative overflow-hidden aspect-video md:aspect-auto">
                  <img
                    src={latestPost.image}
                    alt={latestPost.title}
                    // Anonymous request, so Medium sets no cookies.
                    crossOrigin="anonymous"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 rounded-t-xl md:rounded-l-xl md:rounded-t-none"
                  />
                  <div className="absolute inset-0 border-4 border-transparent group-hover:border-t-red-500 group-hover:border-l-red-500 transition-colors duration-300" />
                </div>

                {/* Content */}
                <CardContent className="w-full md:w-1/2 p-5 md:p-8">
                  <div className="flex flex-wrap items-center gap-2 mb-3 md:mb-4">
                    <Badge className={getSourceBadgeColor(latestPost.source)}>
                      {latestPost.source}
                    </Badge>
                    <div className="flex items-center text-xs md:text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4 mr-1" />
                      {new Date(latestPost.date).toLocaleDateString()}
                    </div>
                    <div className="flex items-center text-xs md:text-sm text-muted-foreground">
                      <Clock className="h-4 w-4 mr-1" />
                      {latestPost.readTime}
                    </div>
                  </div>
                  <h3 className="text-lg md:text-2xl font-bold mb-3 md:mb-4 group-hover:text-red-600 transition-colors">
                    {latestPost.title}
                  </h3>
                  <p className="text-sm md:text-base text-muted-foreground mb-4 md:mb-6">
                    {latestPost.excerpt}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4 md:mb-6">
                    {latestPost.tags.map((tag) => (
                      <Badge key={tag} variant="secondary">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 md:gap-0">
                    <Button
                      className="relative inline-flex items-center gap-2 px-4 py-2 md:px-5 md:py-2.5 rounded-lg text-white font-semibold shadow-md bg-gradient-to-r from-pink-500 to-red-500 hover:from-pink-600 hover:to-red-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-400 transition duration-200 text-sm md:text-base"
                      asChild
                    >
                      <PostLink post={latestPost}>
                        <ExternalLink className="h-4 w-4" />
                        Read Article
                      </PostLink>
                    </Button>
                    {latestPost.views && (
                      <span className="text-xs md:text-sm text-muted-foreground">
                        {latestPost.views} views
                      </span>
                    )}
                  </div>
                  <OfferCTA title={latestPost.title} tags={latestPost.tags} />
                </CardContent>
              </div>
            </Card>
          </section>
        )}

        {/* Articles Grid */}
        <section>
          <h2 className="text-xl md:text-2xl font-bold mb-5 md:mb-8">
            All Articles
          </h2>
          <div className="relative max-w-md mb-6 md:mb-8">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search articles by title or tag…"
              aria-label="Search articles"
              className="w-full pl-9 pr-9 py-2.5 rounded-full border border-gray-200 dark:border-gray-700 bg-white/80 dark:bg-gray-900/80 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 theme-green:focus:ring-green-400 dark:focus:ring-blue-500 theme-green:dark:focus:ring-green-500 transition-shadow"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
          {isLoading && blogPosts.length === 0 && (
            // Full height keeps the footer off screen, so it does not jump when posts arrive.
            <div className="min-h-screen text-center py-12">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 theme-green:border-green-600"></div>
              <p className="mt-4 text-gray-600 dark:text-gray-400">Loading Medium articles...</p>
            </div>
          )}
          {query && searchedPosts.length === 0 && (
            <div className="text-center py-12 text-gray-500 dark:text-gray-400">
              No articles match "{search}". Try a different keyword.
            </div>
          )}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8">
            {searchedPosts.map((post, index) => (
                <Card
                  key={post.id}
                  className="group overflow-hidden hover:shadow-xl transition-all duration-500 relative rounded-xl"
                  style={{ animationDelay: `${index * 100}ms` }}
                  onMouseEnter={() => setHoveredPost(post.id)}
                  onMouseLeave={() => setHoveredPost(null)}
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      crossOrigin="anonymous"
                      loading="lazy"
                      className="w-full h-40 md:h-48 object-cover transition-transform duration-500 group-hover:scale-105 rounded-t-xl"
                    />
                    <div
                      className={`absolute inset-0 border-2 border-transparent transition-all duration-300 ${
                        hoveredPost === post.id
                          ? "border-t-blue-500 theme-green:border-t-green-500 border-l-blue-500 theme-green:border-l-green-500 shadow-md shadow-blue-500/20 theme-green:shadow-green-500/20"
                          : ""
                      }`}
                    />
                  </div>
                  <CardContent className="p-4 md:p-6">
                    <div className="flex items-center justify-between mb-2 md:mb-3">
                      <Badge className={getSourceBadgeColor(post.source)}>
                        {post.source}
                      </Badge>
                      {post.views && (
                        <span className="text-xs text-muted-foreground">
                          {post.views} views
                        </span>
                      )}
                    </div>
                    <h3 className="font-bold mb-2 md:mb-3 group-hover:text-blue-600 theme-green:group-hover:text-green-700 transition-colors line-clamp-2 text-base md:text-lg">
                      {post.title}
                    </h3>
                    <p className="text-xs md:text-sm text-muted-foreground mb-3 md:mb-4 line-clamp-3">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center text-xs text-muted-foreground mb-3 md:mb-4">
                      <Calendar className="h-3 w-3 mr-1" />
                      {new Date(post.date).toLocaleDateString()}
                      <span className="mx-2">•</span>
                      <Clock className="h-3 w-3 mr-1" />
                      {post.readTime}
                    </div>
                    <div className="flex flex-wrap gap-1 mb-3 md:mb-4">
                      {post.tags.slice(0, 3).map((tag) => (
                        <Badge key={tag} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                      {post.tags.length > 3 && (
                        <Badge variant="outline" className="text-xs">
                          +{post.tags.length - 3}
                        </Badge>
                      )}
                    </div>
                    <Button
                      className="bg-blue-600 theme-green:bg-green-700 hover:bg-blue-700 theme-green:hover:bg-green-800 text-white px-4 py-2 md:px-5 md:py-2 rounded-md font-semibold shadow-sm transition duration-200 inline-flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 theme-green:focus:ring-green-500 text-sm md:text-base"
                      asChild
                    >
                      <PostLink post={post}>
                        Read Article
                        <ExternalLink className="h-4 w-4" />
                      </PostLink>
                    </Button>
                    <OfferCTA title={post.title} tags={post.tags} />
                  </CardContent>
                </Card>
              ))}
          </div>
        </section>

        {/* Newsletter Signup */}
        <div className="mt-10 md:mt-16 text-center">
          <div className="glass rounded-xl p-6 md:p-8">
            <h2 className="text-xl md:text-2xl font-bold mb-3 md:mb-4">
              Want to stay updated?
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4 md:mb-6 text-sm md:text-base">
              Follow me on Medium for the latest articles on .NET development
              and Azure cloud solutions.
            </p>
            <div className="flex flex-wrap gap-3 md:gap-4 justify-center mb-4">
              <Button
                variant="outline"
                className="border-blue-600 theme-green:border-green-600 text-blue-600 theme-green:text-green-700 hover:bg-blue-50 theme-green:hover:bg-green-50 hover:text-blue-700 theme-green:hover:text-green-700 hover:border-blue-700 theme-green:hover:border-green-700 transition-colors duration-200 text-sm md:text-base px-4 md:px-6 py-2 md:py-2.5"
                asChild
              >
                <a href={mediumLink} target="_blank" rel="noopener noreferrer">
                  Medium
                </a>
              </Button>
            </div>
            <div className="flex flex-col md:flex-row gap-3 md:gap-6 justify-center">
              <Button
                className="bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white font-semibold px-6 py-3 md:px-8 md:py-3 rounded-xl shadow-lg transition duration-200 text-base md:text-lg"
                asChild
              >
                <a href="/contact/">Get In Touch</a>
              </Button>
              <Button
                className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white font-semibold px-6 py-3 md:px-8 md:py-3 rounded-xl shadow-lg transition duration-200 text-base md:text-lg"
                asChild
              >
                <a href="/projects/">View My Work</a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
    </>
  );
};

export default Blog;
