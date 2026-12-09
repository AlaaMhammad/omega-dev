import { useState } from 'react';
import { BlogArticle } from './BlogArticle';

interface BlogProps {
  onBack: () => void;
}

export function Blog({ onBack }: BlogProps) {
  const [selectedArticle, setSelectedArticle] = useState<number | null>(null);

  const articles = [
    {
      id: 1,
      title: 'مستقبل البرمجة في 2025: كيف تغير Hoska Dev قواعد اللعبة في تطوير التطبيقات',
      excerpt: 'استكشف أحدث الاتجاهات في عالم البرمجة وكيف تساهم شركة Hoska Dev في تشكيل مستقبل التكنولوجيا من خلال حلول مبتكرة وتطبيقات ذكية...',
      image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&h=400&fit=crop',
      date: '15 ديسمبر 2024',
      category: 'تطوير البرمجيات',
      readTime: '8 دقائق',
      author: 'فريق Omega Dev'
    },
    {
      id: 2,
      title: 'من الصفر إلى الاحتراف: دليل شامل لتعلم البرمجة مع منصات Hoska Dev التعليمية',
      excerpt: 'رحلة تعليمية متكاملة لتعلم البرمجة من البداية، مع نصائح من خبراء Hoska Dev وأفضل الممارسات في عالم التطوير...',
      image: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800&h=400&fit=crop',
      date: '10 ديسمبر 2024',
      category: 'تعليم البرمجة',
      readTime: '10 دقائق',
      author: 'فريق Omega Dev'
    },
    {
      id: 3,
      title: 'بناء التطبيقات التعليمية الذكية: خبرة Hoska Dev في تطوير منصات Omega Dev',
      excerpt: 'نظرة عميقة على كيفية تطوير التطبيقات التعليمية الحديثة باستخدام أحدث التقنيات، مع دراسة حالة منصة Omega Dev...',
      image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=400&fit=crop',
      date: '5 ديسمبر 2024',
      category: 'تطوير التطبيقات',
      readTime: '12 دقيقة',
      author: 'فريق Omega Dev'
    }
  ];

  if (selectedArticle !== null) {
    return <BlogArticle articleId={selectedArticle} onBack={() => setSelectedArticle(null)} />;
  }

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-br from-indigo-600 via-purple-600 to-indigo-700 pt-20 pb-32 px-4">
        <div className="max-w-7xl mx-auto">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-white/90 hover:text-white mb-8 transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>العودة للموقع</span>
          </button>
          <h1 className="text-5xl text-white mb-6">مدونة Omega Dev</h1>
          <p className="text-xl text-white/90 max-w-3xl">
            مقالات تقنية وتعليمية حول البرمجة، تطوير التطبيقات، وأفضل الممارسات في عالم التكنولوجيا
          </p>
        </div>
      </div>

      {/* Articles Grid */}
      <div className="max-w-7xl mx-auto px-4 -mt-20 pb-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article) => (
            <div key={article.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all group cursor-pointer">
              <div className="relative overflow-hidden">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4 bg-indigo-600 text-white px-3 py-1 rounded-lg text-xs">
                  {article.category}
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
                  <span className="flex items-center gap-1">
                    <span>📅</span>
                    {article.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <span>⏱️</span>
                    {article.readTime}
                  </span>
                </div>
                <h3 className="text-xl text-gray-900 mb-3 leading-tight group-hover:text-indigo-600 transition-colors">
                  {article.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  {article.excerpt}
                </p>
                <button
                  onClick={() => setSelectedArticle(article.id)}
                  className="text-indigo-600 hover:text-indigo-700 text-sm font-medium flex items-center gap-2 group-hover:gap-3 transition-all"
                >
                  اقرأ المزيد
                  <span>←</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl p-12 text-center shadow-xl">
          <h3 className="text-3xl text-white mb-4">هل تريد تطوير منصة تعليمية مثل Omega Dev؟</h3>
          <p className="text-white/90 mb-8 max-w-2xl mx-auto">
            تواصل مع Hoska Dev للحصول على حلول برمجية متكاملة وتطبيقات ذكية تناسب احتياجاتك
          </p>
          <a
            href="https://hoskadev.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-white text-indigo-700 px-8 py-4 rounded-xl hover:bg-gray-100 transition-all text-lg font-medium shadow-lg"
          >
            تواصل مع Hoska Dev 🚀
          </a>
        </div>
      </div>
    </div>
  );
}
