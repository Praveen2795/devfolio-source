import React from 'react';
import { Calendar, Clock, ArrowUpRight, Tag } from 'lucide-react';
import { Link } from 'react-router-dom';
import Newsletter from '../components/Newsletter';
import { blogPosts } from 'virtual:blog-posts';

// Helper to format date nicely
const formatDate = (dateStr: string): string => {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

const Blogs: React.FC = () => {
  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="px-6 container mx-auto max-w-4xl">
        <div className="mb-16 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 animate-fade-in-up">Technical Insights</h1>
          <p className="text-slate-400 text-lg animate-fade-in-up" style={{ animationDelay: '100ms' }}>
            Thoughts on AI research, system architecture, and the future of data science.
          </p>
        </div>

        <div className="space-y-12 mb-20">
          {blogPosts.map((blog, index) => (
            <article 
              key={blog.frontmatter.slug} 
              className="group relative bg-card/30 backdrop-blur-sm rounded-3xl p-6 md:p-8 border border-slate-800 hover:border-primary/30 transition-all hover:bg-card/50 opacity-0 animate-fade-in-up"
              style={{ animationDelay: `${index * 150 + 200}ms` }}
            >
              <div className="flex flex-col md:flex-row gap-8 items-start">
                 {/* Clickable Image */}
                 <Link 
                   to={`/blogs/${blog.frontmatter.slug}`} 
                   className="w-full md:w-64 h-48 shrink-0 rounded-2xl overflow-hidden block"
                   aria-label={`Read article: ${blog.frontmatter.title}`}
                 >
                    <img 
                      src={blog.frontmatter.image || 'https://picsum.photos/seed/default-blog/800/400'} 
                      alt={blog.frontmatter.title} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                 </Link>
                 
                 <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 mb-3">
                      {blog.frontmatter.tags.slice(0, 2).map(tag => (
                        <span key={tag} className="px-2 py-1 bg-primary/10 text-primary rounded-md font-medium flex items-center gap-1">
                          <Tag size={10} /> {tag}
                        </span>
                      ))}
                      <span className="flex items-center gap-1"><Calendar size={12}/> {formatDate(blog.frontmatter.date)}</span>
                      <span className="flex items-center gap-1"><Clock size={12}/> {blog.readingTime}</span>
                    </div>
                    
                    {/* Clickable Title */}
                    <Link to={`/blogs/${blog.frontmatter.slug}`} className="block">
                      <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-primary transition-colors">
                        {blog.frontmatter.title}
                      </h3>
                    </Link>
                    
                    <p className="text-slate-400 leading-relaxed mb-6">
                      {blog.frontmatter.description}
                    </p>
                    
                    <Link 
                      to={`/blogs/${blog.frontmatter.slug}`}
                      className="inline-flex items-center gap-2 text-white font-medium hover:text-primary transition-colors"
                    >
                      Read Article <ArrowUpRight size={16} />
                    </Link>
                 </div>
              </div>
            </article>
          ))}
        </div>
      </div>
      
      {/* Newsletter */}
      <Newsletter />
    </div>
  );
};

export default Blogs;