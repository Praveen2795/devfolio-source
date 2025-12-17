import React, { useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, Tag, User } from 'lucide-react';
import Newsletter from '../components/Newsletter';
import { blogPosts } from 'virtual:blog-posts';

// Helper to format date nicely
const formatDate = (dateStr: string): string => {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

const BlogPost: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const blog = blogPosts.find(b => b.frontmatter.slug === slug);

  useEffect(() => {
    if (!blog) {
      navigate('/blogs');
    }
  }, [blog, navigate]);

  if (!blog) return null;

  return (
    <div className="pt-24 pb-20 px-6 min-h-screen">
      <div className="container mx-auto max-w-3xl">
        
        <Link to="/blogs" className="inline-flex items-center gap-2 text-slate-400 hover:text-primary mb-8 transition-colors group">
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
          Back to Blogs
        </Link>

        <article className="animate-fade-in-up">
          <div className="mb-8">
            <div className="flex flex-wrap gap-2 mb-4">
              {blog.frontmatter.tags.map(tag => (
                <span key={tag} className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">
                  {tag}
                </span>
              ))}
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              {blog.frontmatter.title}
            </h1>
            
            <div className="flex flex-wrap items-center gap-6 text-slate-400 text-sm border-b border-slate-800 pb-8">
              <span className="flex items-center gap-2"><User size={16}/> {blog.frontmatter.author}</span>
              <span className="flex items-center gap-2"><Calendar size={16}/> {formatDate(blog.frontmatter.date)}</span>
              <span className="flex items-center gap-2"><Clock size={16}/> {blog.readingTime}</span>
            </div>
          </div>

          {blog.frontmatter.image && (
            <div className="mb-10 rounded-2xl overflow-hidden shadow-2xl border border-slate-800">
               <img src={blog.frontmatter.image} alt={blog.frontmatter.title} className="w-full h-auto object-cover" />
            </div>
          )}

          {/* Render markdown HTML content with styled prose */}
          <div 
            className="blog-content prose prose-invert prose-lg max-w-none
              prose-headings:text-white prose-headings:font-bold
              prose-h1:text-4xl prose-h1:mt-10 prose-h1:mb-6
              prose-h2:text-3xl prose-h2:mt-10 prose-h2:mb-4
              prose-h3:text-2xl prose-h3:mt-8 prose-h3:mb-4
              prose-p:text-slate-300 prose-p:leading-8 prose-p:mb-4
              prose-a:text-primary prose-a:hover:underline
              prose-strong:text-white prose-strong:font-semibold
              prose-ul:text-slate-300 prose-ol:text-slate-300
              prose-li:mb-2 prose-li:leading-7
              prose-blockquote:border-l-primary prose-blockquote:text-slate-400
              prose-code:text-primary prose-code:bg-slate-800 prose-code:px-1 prose-code:py-0.5 prose-code:rounded
              prose-pre:bg-slate-900 prose-pre:border prose-pre:border-slate-700"
            dangerouslySetInnerHTML={{ __html: blog.content }}
          />

          {/* Separator */}
          <hr className="my-16 border-slate-800" />

          {/* Contextual Newsletter */}
          <div className="mt-8">
            <Newsletter 
              title="Enjoyed this article?" 
              subTitle="Get the latest AI insights delivered directly to your inbox. No spam, just code and concepts." 
              compact={true}
            />
          </div>
        </article>
      </div>
    </div>
  );
};

export default BlogPost;