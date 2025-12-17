declare module 'virtual:blog-posts' {
  export interface BlogFrontmatter {
    title: string;
    date: string;
    description: string;
    tags: string[];
    slug: string;
    author: string;
    image?: string;
  }

  export interface BlogPost {
    frontmatter: BlogFrontmatter;
    content: string;
    rawContent: string;
    readingTime: string;
  }

  export const blogPosts: BlogPost[];
}
