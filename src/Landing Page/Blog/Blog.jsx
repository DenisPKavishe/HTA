// const posts = [
//   {
//     image:
//       "https://lh3.googleusercontent.com/aida-public/AB6AXuB9QeIp4ms3jAjhJKqgImNXiJDnBO9Kwf1y43JWVUDPbl_P34ufG08ngccN0k6mpKCS0it1vFtVsw1cqIXjWEgguuWbX-XPWZTK-_WhfUsHWGlzzlqoSfxFDQWQQVlbaMFomARP50Gw0P-L0_di4MObWBcxiKl6Wr7N2U2f_HG3KIActiA1JSrzp91HJ4ofER_CVpbQ1ifboptLyDhOKW39vx-i9vJYZdn4Rcz98sw4MqGLEaAK74ziUYDrAdD0R2rXPn0OzqlPaeo",
//     alt: "Professional camera photographing a giraffe",
//     category: "Safari Tips",
//     title: "10 Essential Items for Your First African Safari",
//     excerpt:
//       "Packing for the bush requires a balance between necessity and weight limits. Here's our definitive list...",
//   },
//   {
//     image:
//       "https://lh3.googleusercontent.com/aida-public/AB6AXuAonyeekTV10Kl6vgFmhOPCd3mwF6cEnvBFL89mCvos5Mh94mBARVHogIKayN0pA9JLLmuEBmcmAq9FCZ3Hu5LbVvJeB_TW8GRVg4WiPED3jWsIia5kL8AQEfUxdQIYRl9bwmSqvYOoFte_X375mb_ASwZAVu3g-bbm6SjBtw6DaVAT6UukAvxtf6qd4ugIzxUHJ23rVFYMJrqzkCG7jIBg5e6pnyuRlhjocRsJkN0dax7kLs2avh4V3Xq4IibHaBirTGFw3NuWXLc",
//     alt: "Hikers walking towards Kilimanjaro",
//     category: "Hiking Guide",
//     title: "Which Kilimanjaro Route is Right for You?",
//     excerpt:
//       "Machame, Lemosho, or Marangu? Each route offers a unique experience and summit success potential...",
//   },
//   {
//     image:
//       "https://lh3.googleusercontent.com/aida-public/AB6AXuBMVhwgcoiQv16xtpOs9wvPM38Zc4CRLToBDe_-AoboHy9aaKSFSVUOpLuHY_pWdNcilb2z1z1611oJ5Cn_EvZs3xGiferNRgEPW8P7k99Yg9jp8wGadX6hbrmubyapzosuV6dHxQBJdKb6A1RvoRfWa3dtwZKNJ6GIdvEckhE7xo8KF0UAa5uJsapETxPFMyOynfATO9-ILVyc1MeQhj-8FXX3j07GUH7JTTJjbM9UnIPsbLfAuXQJCa_yEcZyI48Pyp6dT5jRnZA",
//     alt: "Plate of fresh tropical seafood in Zanzibar",
//     category: "Food & Culture",
//     title: "The Flavors of Zanzibar: A Spice Tour Guide",
//     excerpt:
//       "Discover why Zanzibar is known as the Spice Island. Explore the markets and traditional Swahili cuisine...",
//   },
// ];

// function BlogCard({ image, alt, category, title, excerpt }) {
//   return (
//     <article className="bg-white dark:bg-background-dark rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
//       <img className="w-full h-56 object-cover" src={image} alt={alt} />
//       <div className="p-6">
//         <span className="text-primary text-xs font-bold uppercase tracking-wider">{category}</span>
//         <h3 className="text-xl font-bold mt-2 mb-3">{title}</h3>
//         <p className="text-slate-500 text-sm mb-4 leading-relaxed">{excerpt}</p>
//         <a href="#" className="text-sm font-bold flex items-center gap-2">
//           Read More{" "}
//           <span className="material-symbols-outlined text-sm">arrow_forward</span>
//         </a>
//       </div>
//     </article>
//   );
// }

// export default function Blog() {
//   return (
//     <section className="py-24 px-4 bg-background-light dark:bg-slate-900" id="blog">
//       <div className="max-w-7xl mx-auto">
//         <div className="flex justify-between items-end mb-12">
//           <div>
//             <span className="text-primary font-bold uppercase tracking-widest text-sm">
//               Travel Insights
//             </span>
//             <h2 className="text-4xl font-bold mt-2">Latest from the Blog</h2>
//           </div>
//           <button className="text-slate-900 dark:text-white font-bold flex items-center gap-1">
//             Read all posts{" "}
//             <span className="material-symbols-outlined">north_east</span>
//           </button>
//         </div>

//         <div className="grid md:grid-cols-3 gap-8">
//           {posts.map((post) => (
//             <BlogCard key={post.title} {...post} />
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }


const posts = [
  {
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuB9QeIp4ms3jAjhJKqgImNXiJDnBO9Kwf1y43JWVUDPbl_P34ufG08ngccN0k6mpKCS0it1vFtVsw1cqIXjWEgguuWbX-XPWZTK-_WhfUsHWGlzzlqoSfxFDQWQQVlbaMFomARP50Gw0P-L0_di4MObWBcxiKl6Wr7N2U2f_HG3KIActiA1JSrzp91HJ4ofER_CVpbQ1ifboptLyDhOKW39vx-i9vJYZdn4Rcz98sw4MqGLEaAK74ziUYDrAdD0R2rXPn0OzqlPaeo",
    alt: "Professional camera photographing a giraffe",
    category: "Safari Tips",
    title: "10 Essential Items for Your First African Safari",
    excerpt:
      "Packing for the bush requires a balance between necessity and weight limits. Here's our definitive list...",
  },
  {
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAonyeekTV10Kl6vgFmhOPCd3mwF6cEnvBFL89mCvos5Mh94mBARVHogIKayN0pA9JLLmuEBmcmAq9FCZ3Hu5LbVvJeB_TW8GRVg4WiPED3jWsIia5kL8AQEfUxdQIYRl9bwmSqvYOoFte_X375mb_ASwZAVu3g-bbm6SjBtw6DaVAT6UukAvxtf6qd4ugIzxUHJ23rVFYMJrqzkCG7jIBg5e6pnyuRlhjocRsJkN0dax7kLs2avh4V3Xq4IibHaBirTGFw3NuWXLc",
    alt: "Hikers walking towards Kilimanjaro",
    category: "Hiking Guide",
    title: "Which Kilimanjaro Route is Right for You?",
    excerpt:
      "Machame, Lemosho, or Marangu? Each route offers a unique experience and summit success potential...",
  },
  {
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBMVhwgcoiQv16xtpOs9wvPM38Zc4CRLToBDe_-AoboHy9aaKSFSVUOpLuHY_pWdNcilb2z1z1611oJ5Cn_EvZs3xGiferNRgEPW8P7k99Yg9jp8wGadX6hbrmubyapzosuV6dHxQBJdKb6A1RvoRfWa3dtwZKNJ6GIdvEckhE7xo8KF0UAa5uJsapETxPFMyOynfATO9-ILVyc1MeQhj-8FXX3j07GUH7JTTJjbM9UnIPsbLfAuXQJCa_yEcZyI48Pyp6dT5jRnZA",
    alt: "Plate of fresh tropical seafood in Zanzibar",
    category: "Food & Culture",
    title: "The Flavors of Zanzibar: A Spice Tour Guide",
    excerpt:
      "Discover why Zanzibar is known as the Spice Island. Explore the markets and traditional Swahili cuisine...",
  },
];

function BlogCard({ image, alt, category, title, excerpt }) {
  return (
    <article className="bg-white dark:bg-background-dark rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      <img
        className="w-full h-56 max-w-full object-cover"
        src={image}
        alt={alt}
      />
      <div className="p-6">
        <span className="text-sky-400 text-xs font-bold uppercase tracking-wider">
          {category}
        </span>
        <h3 className="text-xl font-bold mt-2 mb-3">{title}</h3>
        <p className="text-slate-500 text-sm mb-4 leading-relaxed">{excerpt}</p>
        <a href="#" className="text-sm font-bold flex items-center gap-2">
          Read More{" "}
          <span className="material-symbols-outlined text-sm">arrow_forward</span>
        </a>
      </div>
    </article>
  );
}

export default function Blog() {
  return (
    <section
      className="py-24 px-4 bg-sky-50 dark:bg-slate-900"
      id="blog"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-12">
          <div>
            <span className="text-sky-400 font-bold uppercase tracking-widest text-sm">
              Travel Insights
            </span>
            <h2 className="text-4xl font-bold mt-2">Latest from the Blog</h2>
          </div>
          <button className="text-slate-900 dark:text-white font-bold flex items-center gap-1">
            Read all posts{" "}
            <span className="material-symbols-outlined">north_east</span>
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {posts.map((post) => (
            <BlogCard key={post.title} {...post} />
          ))}
        </div>
      </div>
    </section>
  );
}