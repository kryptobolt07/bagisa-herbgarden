"use client";
import { useState, useEffect, useRef } from "react";
import { 
  MessageCircle, Heart, Share2, UserCheck, 
  Leaf, Image as ImageIcon, X, TrendingUp 
} from "lucide-react";

interface Post {
  id: number;
  author: string;
  role: string;
  avatar: string;
  content: string;
  image?: string;
  likes: number;
  likedByMe: boolean;
  comments: number;
  tags: string[];
  time: string;
}

export default function HerbiMateCommunity() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [postText, setPostText] = useState("");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const demoPosts: Post[] = [
      {
        id: 1,
        author: "Dr. Arshia",
        role: "Ayurveda Expert",
        avatar: "https://i.pravatar.cc/150?u=arshia",
        content: "Just harvested some fresh Brahmi! It's excellent for focus. Does anyone have a preferred way to make Brahmi tea?",
        image: "https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?q=80&w=500",
        likes: 24,
        likedByMe: false,
        comments: 8,
        tags: ["Ayurveda", "BrainHealth"],
        time: "2h ago"
      },
    ];
    setPosts(demoPosts);
  }, []);

  const handleImageClick = () => fileInputRef.current?.click();
  
  const onImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedImage(URL.createObjectURL(e.target.files[0]));
    }
  };

  const handlePostSubmit = () => {
    if (!postText.trim() && !selectedImage) return;
    const newEntry: Post = {
      id: Date.now(),
      author: "You",
      role: "Home Herbalist",
      avatar: "https://i.pravatar.cc/150?u=user",
      content: postText,
      image: selectedImage || undefined,
      likes: 0,
      likedByMe: false,
      comments: 0,
      tags: ["Community"],
      time: "Just now"
    };
    setPosts([newEntry, ...posts]);
    setPostText("");
    setSelectedImage(null);
  };

  const handleLike = (id: number) => {
    setPosts(posts.map(post => (post.id === id ? {
      ...post,
      likes: post.likedByMe ? post.likes - 1 : post.likes + 1,
      likedByMe: !post.likedByMe
    } : post)));
  };

  return (
    <div 
      className="min-h-screen w-full bg-cover bg-fixed bg-center py-12 md:py-24 lg:py-32 px-4 md:px-6"
      style={{ backgroundImage: "url('/images/collectionbg.png')" }} 
    >
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        
        {/* LEFT SIDEBAR - Becomes a simple row or hidden on small screens */}
        <aside className="order-2 lg:order-1 lg:col-span-4 space-y-6 lg:space-y-8 lg:sticky lg:top-32 h-fit">
          
          {/* Profile Card */}
          <div className="bg-white/10 backdrop-blur-2xl border border-white/20 rounded-[1.5rem] md:rounded-[2rem] p-6 md:p-8 shadow-2xl text-center">
            <div className="w-16 h-16 md:w-24 md:h-24 rounded-full border-4 border-teal-400 p-1 mx-auto mb-4">
              <img src="https://i.pravatar.cc/150?u=user" className="rounded-full w-full h-full object-cover" alt="Profile" />
            </div>
            <h2 className="text-white font-bold text-xl md:text-2xl">My Garden Profile</h2>
            <p className="text-teal-400 font-semibold mb-4 md:mb-6 uppercase text-[10px] tracking-widest">Seedling Level</p>
            <div className="w-full bg-white/10 h-2 rounded-full mb-2">
              <div className="bg-teal-500 h-full w-1/3 rounded-full shadow-[0_0_15px_rgba(20,184,166,0.6)]"></div>
            </div>
            <p className="text-white/40 text-[9px] tracking-widest uppercase">340 XP to Botanist</p>
          </div>

          {/* Expert Directory */}
          <div className="bg-white/10 backdrop-blur-2xl border border-white/20 rounded-[1.5rem] md:rounded-[2rem] p-6 md:p-8">
            <h3 className="text-teal-400 font-bold mb-6 uppercase tracking-widest text-xs md:text-sm flex items-center gap-2">
              <UserCheck size={18} /> Verified Experts
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 lg:gap-6">
              {[
                { name: "Dr. S. Raman", expert: "Siddha" },
                { name: "Hakim Faisal", expert: "Unani" },
                { name: "Prof. Meera", expert: "Ayurveda" }
              ].map(expert => (
                <div key={expert.name} className="flex items-center gap-4 group cursor-pointer">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-white/10 flex items-center justify-center text-white font-bold border border-white/10 group-hover:bg-teal-500 transition-all">
                    {expert.name[0]}
                  </div>
                  <div>
                    <p className="text-white font-bold text-sm md:text-base group-hover:text-teal-300 transition-colors">{expert.name}</p>
                    <p className="text-[9px] text-yellow-400 font-black uppercase tracking-widest">{expert.expert}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </aside>

        {/* MAIN FEED */}
        <main className="order-1 lg:order-2 lg:col-span-8 space-y-8 md:space-y-12">
          <header className="text-center lg:text-left">
            <h1 className="text-4xl sm:text-6xl md:text-8xl font-black text-white mb-2 tracking-tighter">
              Herbi-mate
            </h1>
            <div className="h-1.5 md:h-2 w-24 md:w-32 bg-yellow-400 rounded-full mx-auto lg:mx-0"></div>
          </header>

          {/* CREATE POST BOX */}
          <div className="bg-white rounded-[1.5rem] md:rounded-[3rem] p-6 md:p-8 shadow-2xl">
            <div className="flex flex-col sm:flex-row gap-4 md:gap-6 mb-6">
              <img src="https://i.pravatar.cc/150?u=user" className="w-12 h-12 md:w-16 md:h-16 rounded-2xl md:rounded-3xl object-cover shadow-lg self-start" alt="Avatar" />
              <div className="flex-1 space-y-4">
                <textarea 
                  value={postText}
                  onChange={(e) => setPostText(e.target.value)}
                  placeholder="What's happening in your garden?" 
                  className="w-full bg-gray-50 rounded-2xl md:rounded-3xl p-4 md:p-6 border-none focus:ring-2 focus:ring-teal-500/20 text-gray-800 placeholder-gray-400 resize-none h-24 md:h-32 text-base md:text-xl"
                />
                {selectedImage && (
                  <div className="relative inline-block mt-2">
                    <img src={selectedImage} className="w-32 h-32 md:w-48 md:h-48 object-cover rounded-2xl md:rounded-3xl border-4 border-gray-100 shadow-md" alt="Preview" />
                    <button onClick={() => setSelectedImage(null)} className="absolute -top-2 -right-2 bg-red-500 text-white p-1 rounded-full shadow-lg">
                      <X size={16} />
                    </button>
                  </div>
                )}
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 sm:ml-20">
              <div className="flex gap-6">
                <input type="file" hidden ref={fileInputRef} accept="image/*" onChange={onImageChange} />
                <button onClick={handleImageClick} className="text-gray-400 hover:text-teal-600 transition-all flex items-center gap-2 font-bold">
                  <ImageIcon size={20} className="md:w-6 md:h-6" /> <span className="text-xs md:text-sm">Photo</span>
                </button>
                <button className="text-gray-400 hover:text-teal-600 transition-all flex items-center gap-2 font-bold">
                  <Leaf size={20} className="md:w-6 md:h-6" /> <span className="text-xs md:text-sm">Herb</span>
                </button>
              </div>
              <button 
                onClick={handlePostSubmit}
                className="w-full sm:w-auto bg-teal-600 hover:bg-teal-700 text-white font-bold px-8 md:px-12 py-3 md:py-4 rounded-xl md:rounded-[2rem] transition-all shadow-xl active:scale-95 text-sm md:text-base"
              >
                Post to Feed
              </button>
            </div>
          </div>

          {/* POSTS LIST */}
          <div className="space-y-8 md:space-y-12">
            {posts.map(post => (
              <div key={post.id} className="bg-white rounded-[2rem] md:rounded-[4rem] p-6 md:p-12 shadow-xl hover:shadow-2xl transition-all duration-500">
                <div className="flex justify-between items-start mb-6 md:mb-10">
                  <div className="flex gap-4 md:gap-6">
                    <img src={post.avatar} className="w-10 h-10 md:w-16 md:h-16 rounded-xl md:rounded-3xl object-cover border-2 md:border-4 border-gray-50" alt="Author" />
                    <div>
                      <h4 className="text-gray-900 font-bold text-lg md:text-2xl flex items-center gap-2">
                        {post.author}
                        {post.role.includes("Expert") && <UserCheck size={16} className="text-teal-500 md:w-5 md:h-5" />}
                      </h4>
                      <p className="text-gray-500 font-medium text-xs md:text-base">{post.role} • {post.time}</p>
                    </div>
                  </div>
                  <button className="text-gray-300 hover:text-gray-600"><Share2 size={20}/></button>
                </div>

                <p className="text-gray-700 text-lg md:text-2xl leading-relaxed mb-6 md:mb-10 font-medium">{post.content}</p>

                {post.image && (
                  <div className="rounded-[1.5rem] md:rounded-[3rem] overflow-hidden mb-6 md:mb-10 shadow-inner">
                    <img src={post.image} className="w-full h-64 md:h-[500px] object-cover" alt="Post content" />
                  </div>
                )}

                <div className="flex gap-6 md:gap-10 pt-6 md:pt-10 border-t border-gray-100">
                  <button 
                    onClick={() => handleLike(post.id)}
                    className={`flex items-center gap-2 md:gap-3 transition-all ${post.likedByMe ? 'text-red-500' : 'text-gray-400 hover:text-red-500'}`}
                  >
                    <Heart size={24} className={post.likedByMe ? "fill-current" : "md:w-7 md:h-7"} /> 
                    <span className="font-bold text-base md:text-xl">{post.likes}</span>
                  </button>
                  <button className="flex items-center gap-2 md:gap-3 text-gray-400 hover:text-teal-600 transition-all">
                    <MessageCircle size={24} className="md:w-7 md:h-7" /> 
                    <span className="font-bold text-base md:text-xl">{post.comments}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}