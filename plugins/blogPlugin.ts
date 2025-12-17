import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { marked } from 'marked';
import type { Plugin } from 'vite';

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
  content: string; // HTML content
  rawContent: string; // Raw markdown
  readingTime: string;
}

// Curated list of tech/AI images from Unsplash
const TECH_IMAGES = [
  'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800', // AI chip
  'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800', // Circuit board
  'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800',    // Code screen
  'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800', // AI robot
  'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800', // Robot hand
  'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800', // Matrix code
  'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800',    // Cyber security
  'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800',    // Data center
  'https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=800', // Coding laptop
  'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800', // Digital globe
  'https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=800', // Laptop glow
  'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=800', // Tech workspace
];

// Get a consistent random image based on slug (same slug = same image)
function getRandomTechImage(slug: string): string {
  // Use slug to generate a consistent index
  let hash = 0;
  for (let i = 0; i < slug.length; i++) {
    const char = slug.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  const index = Math.abs(hash) % TECH_IMAGES.length;
  return TECH_IMAGES[index];
}

// Calculate reading time based on word count
function calculateReadingTime(content: string): string {
  const wordsPerMinute = 200;
  const wordCount = content.trim().split(/\s+/).length;
  const minutes = Math.ceil(wordCount / wordsPerMinute);
  return `${minutes} min read`;
}

// Load all markdown blog posts
function loadBlogPosts(blogsDir: string): BlogPost[] {
  if (!fs.existsSync(blogsDir)) {
    console.warn(`Blogs directory not found: ${blogsDir}`);
    return [];
  }

  const files = fs.readdirSync(blogsDir).filter(file => file.endsWith('.md'));
  
  const posts: BlogPost[] = files.map(file => {
    const filePath = path.join(blogsDir, file);
    const fileContent = fs.readFileSync(filePath, 'utf-8');
    const { data, content } = matter(fileContent);
    
    const frontmatter = data as BlogFrontmatter;
    
    // Auto-assign a random tech image if none provided
    if (!frontmatter.image) {
      frontmatter.image = getRandomTechImage(frontmatter.slug || file);
    }
    
    const htmlContent = marked(content) as string;
    const readingTime = calculateReadingTime(content);

    return {
      frontmatter,
      content: htmlContent,
      rawContent: content,
      readingTime,
    };
  });

  // Sort by date (newest first)
  posts.sort((a, b) => {
    const dateA = new Date(a.frontmatter.date);
    const dateB = new Date(b.frontmatter.date);
    return dateB.getTime() - dateA.getTime();
  });

  return posts;
}

// Vite plugin to expose blog posts as a virtual module
export function blogPlugin(): Plugin {
  const virtualModuleId = 'virtual:blog-posts';
  const resolvedVirtualModuleId = '\0' + virtualModuleId;

  return {
    name: 'vite-plugin-blog',
    
    resolveId(id) {
      if (id === virtualModuleId) {
        return resolvedVirtualModuleId;
      }
    },
    
    load(id) {
      if (id === resolvedVirtualModuleId) {
        const blogsDir = path.resolve(process.cwd(), 'content/blogs');
        const posts = loadBlogPosts(blogsDir);
        
        return `export const blogPosts = ${JSON.stringify(posts, null, 2)};`;
      }
    },

    // Watch for changes in the content/blogs directory
    configureServer(server) {
      const blogsDir = path.resolve(process.cwd(), 'content/blogs');
      
      server.watcher.add(blogsDir);
      
      server.watcher.on('change', (filePath) => {
        if (filePath.startsWith(blogsDir) && filePath.endsWith('.md')) {
          // Invalidate the virtual module to reload blog posts
          const module = server.moduleGraph.getModuleById(resolvedVirtualModuleId);
          if (module) {
            server.moduleGraph.invalidateModule(module);
            server.ws.send({ type: 'full-reload' });
          }
        }
      });

      server.watcher.on('add', (filePath) => {
        if (filePath.startsWith(blogsDir) && filePath.endsWith('.md')) {
          const module = server.moduleGraph.getModuleById(resolvedVirtualModuleId);
          if (module) {
            server.moduleGraph.invalidateModule(module);
            server.ws.send({ type: 'full-reload' });
          }
        }
      });
    },
  };
}

export default blogPlugin;
