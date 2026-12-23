import React, { useState } from 'react';
import { 
  PlayBoldDuotoneIcon, 
  GlobeBoldDuotoneIcon, 
  VideocameraRecordBoldDuotoneIcon, 
  BoltBoldDuotoneIcon, 
  GraphUpBoldDuotoneIcon, 
  StarsBoldDuotoneIcon, 
  CloseCircleBoldDuotoneIcon 
} from '@solar-icons/react';
import { SolarMotionIcon } from './ui/SolarMotionIcon';

const videoAdsItems = [
  {
    id: 'vid-gopher-museum',
    title: 'Gopher Hole Museum - Summer Recap Video Ad',
    metric: 'Official Museum Spot',
    tag: 'Commercial Ad Production',
    imageUrl: 'https://images.unsplash.com/photo-1548247416-ec66f4900b2e?auto=format&fit=crop&w=800&q=80',
    mp4Src: 'https://assets.mixkit.co/videos/preview/mixkit-funny-prairie-dog-looking-around-42774-large.mp4',
    caption: 'Featuring Devon & Isabelle, bank robberies, game wardens, weddings, and Gopher Hole Museum exhibits.'
  },
  {
    id: 'vid-torrington-town',
    title: 'Welcome to Torrington - Local Attractions & Museum Ad',
    metric: 'Regional Tourism Spot',
    tag: 'High-Engagement Commercial',
    imageUrl: 'https://images.unsplash.com/photo-1500479694472-551d1fb6258d?auto=format&fit=crop&w=800&q=80',
    mp4Src: 'https://assets.mixkit.co/videos/preview/mixkit-suricata-or-meerkat-standing-and-looking-around-42775-large.mp4',
    caption: 'Welcome to Torrington! Enjoying music, outdoor sports, welding, and the World Famous Gopher Hole Museum.'
  },
  {
    id: 'vid-1',
    title: 'Featured Direct-Response Ad Spot',
    metric: 'Featured Campaign',
    tag: 'High-ROAS Ad Spot',
    imageUrl: 'https://img.youtube.com/vi/YIgguLO6FY4/hqdefault.jpg',
    youtubeId: 'YIgguLO6FY4'
  },
  {
    id: 'vid-2',
    title: 'High-Retention Short-Form Hook',
    metric: 'YouTube Shorts Ad',
    tag: 'Viral Retention Hook',
    imageUrl: 'https://img.youtube.com/vi/QosuUuX9fjI/hqdefault.jpg',
    youtubeId: 'QosuUuX9fjI'
  },
  {
    id: 'vid-3',
    title: 'High-Impact Brand Motion Spot',
    metric: 'Conversion Creative',
    tag: 'Shorts & Motion',
    imageUrl: 'https://img.youtube.com/vi/zzKzUVswlWM/hqdefault.jpg',
    youtubeId: 'zzKzUVswlWM'
  },
  {
    id: 'vid-4',
    title: 'High-Conversion Video Ad Spot',
    metric: 'Performance Creative',
    tag: 'Meta & TikTok Shorts',
    imageUrl: 'https://img.youtube.com/vi/9bSBNpvCGA4/hqdefault.jpg',
    youtubeId: '9bSBNpvCGA4'
  },
  {
    id: 'vid-5',
    title: 'Direct-Response Short-Form Spot',
    metric: '+92% Retention Rate',
    tag: 'Viral Motion Creative',
    imageUrl: 'https://img.youtube.com/vi/xpkBqs8zRSw/hqdefault.jpg',
    youtubeId: 'xpkBqs8zRSw'
  }
];

const websiteItems = [
  {
    title: 'The Conscious Collective',
    url: 'https://theconsciouscollective.ca/',
    metric: 'Fractional HR Platform',
    tag: 'Fractional HR Services Web',
    imageUrl: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80',
    comingSoon: false
  },
  {
    title: 'AIPages',
    url: 'https://aipages.tech/',
    metric: 'Agent Marketplace',
    tag: 'AI Agent Market Directory',
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80',
    comingSoon: false
  },
  {
    title: 'Atlas Key',
    url: 'https://atlaskey.ca/',
    metric: 'Private Member Club',
    tag: 'Membership Travel Platform',
    imageUrl: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=600&q=80',
    comingSoon: false
  },
  {
    title: 'Reserved Project Slot',
    url: 'https://your-domain.com',
    metric: 'Available Slot',
    tag: 'Client Build Placeholder',
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80',
    comingSoon: true
  },
  {
    title: 'Reserved Project Slot',
    url: 'https://your-domain.com',
    metric: 'Available Slot',
    tag: 'Client Build Placeholder',
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80',
    comingSoon: true
  }
];

const VideoRow = ({ onSelectVideo }: { onSelectVideo: (item: typeof videoAdsItems[0]) => void }) => {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-center px-4 sm:px-8 max-w-7xl mx-auto text-center">
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-white uppercase font-exo">
          High-ROAS Video Ads & Production
        </h2>
      </div>

      <div className="flex overflow-hidden w-full gap-6">
        <div className="flex gap-6 animate-marquee hover:[animation-play-state:paused]">
          {[...videoAdsItems, ...videoAdsItems, ...videoAdsItems].map((item, i) => (
            <div
              key={i}
              onClick={() => onSelectVideo(item)}
              className="min-w-[340px] rounded-2xl bg-zinc-950/90 border border-white/10 backdrop-blur-md p-3.5 hover:border-[#FE5000]/60 transition-all cursor-pointer group relative overflow-hidden active:scale-[0.98]"
            >
              {/* Thumbnail Container */}
              <div className="relative w-full h-44 bg-black rounded-xl mb-3 overflow-hidden border border-white/5 group-hover:border-[#FE5000]/30 transition-colors">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

                {/* Play Icon Badge Overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-[#FE5000] text-black flex items-center justify-center shadow-[0_0_20px_rgba(254,80,0,0.6)] group-hover:scale-110 transition-transform">
                    <PlayBoldDuotoneIcon className="w-5 h-5 text-black translate-x-0.5" />
                  </div>
                </div>

                {/* Metric Badge */}
                <div className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-md bg-black/80 border border-[#FE5000]/40 backdrop-blur-md text-[#FE5000] text-[11px] font-bold font-mono-code flex items-center gap-1">
                  <SolarMotionIcon icon={BoltBoldDuotoneIcon} size={14} motion="pulse" className="text-[#FE5000]" />
                  {item.metric}
                </div>
              </div>

              {/* Text Info */}
              <div className="px-1">
                <span className="text-[10px] text-[#FE5000] font-mono-code uppercase font-semibold">
                  {item.tag}
                </span>
                <h3 className="text-white font-semibold text-sm line-clamp-1 mt-0.5 group-hover:text-[#FE5000] transition-colors">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const WebRow = () => {
  return (
    <div className="space-y-4 pt-6">
      <div className="flex items-center justify-center px-4 sm:px-8 max-w-7xl mx-auto text-center">
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-white uppercase font-exo">
          Engineered Custom Websites Built
        </h2>
      </div>

      <div className="flex overflow-hidden w-full gap-6">
        <div className="flex gap-6 animate-marquee-reverse hover:[animation-play-state:paused]">
          {[...websiteItems, ...websiteItems, ...websiteItems].map((item, i) => (
            <div
              key={i}
              onClick={() => {
                if (!item.comingSoon) {
                  window.open(item.url, '_blank', 'noopener,noreferrer');
                }
              }}
              className="min-w-[340px] rounded-2xl bg-zinc-950/90 border border-white/10 backdrop-blur-md p-3.5 hover:border-white/40 transition-all cursor-pointer group relative overflow-hidden active:scale-[0.98]"
            >
              {/* Browser Window Mockup Frame */}
              <div className="relative w-full h-44 bg-zinc-900 rounded-xl mb-3 overflow-hidden border border-white/10 group-hover:border-white/30 transition-colors flex flex-col">
                {/* Browser Top Bar */}
                <div className="h-6 bg-zinc-950 px-3 border-b border-white/10 flex items-center justify-between z-10">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-white/30" />
                    <div className="w-2 h-2 rounded-full bg-white/40" />
                    <div className="w-2 h-2 rounded-full bg-[#FE5000]/80" />
                  </div>
                  <div className="text-[9px] text-zinc-400 font-mono-code truncate max-w-[180px]">
                    {item.comingSoon ? 'coming-soon.internal' : item.url}
                  </div>
                  <div className="w-3" />
                </div>

                {/* Screenshot */}
                <div className="relative flex-1 overflow-hidden">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                </div>

                {/* Coming Soon Banner Overlay */}
                {item.comingSoon && (
                  <div className="absolute inset-0 z-20 bg-black/60 backdrop-blur-[2px] flex items-center justify-center p-2 pointer-events-none">
                    <div className="bg-gradient-to-r from-[#FE5000] via-amber-400 to-[#FE5000] text-black font-extrabold text-xs uppercase tracking-widest px-5 py-1.5 rounded-full shadow-[0_0_20px_rgba(254,80,0,0.6)] border border-white/50 transform -rotate-6 scale-105 font-exo flex items-center gap-1.5 animate-pulse">
                      <StarsBoldDuotoneIcon className="w-3.5 h-3.5 text-black" />
                      Coming Soon
                    </div>
                  </div>
                )}

                {/* Metric Badge */}
                <div className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-md bg-black/85 border border-white/20 backdrop-blur-md text-white text-[11px] font-bold font-mono-code flex items-center gap-1 z-10">
                  <SolarMotionIcon icon={GraphUpBoldDuotoneIcon} size={14} motion="pulse" className="text-[#FE5000]" />
                  {item.comingSoon ? 'Launch In Progress' : item.metric}
                </div>
              </div>

              {/* Text Info */}
              <div className="px-1">
                <span className="text-[10px] text-zinc-400 font-mono-code uppercase font-semibold">
                  {item.comingSoon ? 'Upcoming Launch' : item.tag}
                </span>
                <h3 className="text-white font-semibold text-sm line-clamp-1 mt-0.5 group-hover:text-white transition-colors">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const PortfolioMarquee = () => {
  const [selectedVideo, setSelectedVideo] = useState<typeof videoAdsItems[0] | null>(null);

  return (
    <section className="py-20 bg-transparent overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 text-center">
        <h2 className="site-headline-h2 text-white">
          Proven Enterprise Performance
        </h2>
        <p className="site-subheadline text-[#DFDFE3] max-w-2xl mx-auto mt-3">
          Explore direct-response commercial productions, high-converting web builds, and live creative assets deployed for our partners.
        </p>
      </div>

      <div className="relative space-y-12">
        <div className="absolute left-0 top-0 h-full w-24 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 h-full w-24 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />
        
        <VideoRow onSelectVideo={(item) => setSelectedVideo(item)} />
        <WebRow />
      </div>

      {/* Embedded YouTube Video Modal */}
      {selectedVideo && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6 animate-fadeIn">
          <div className="relative w-full max-w-4xl bg-zinc-950 border border-white/20 rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(254,80,0,0.3)]">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-4 sm:px-6 bg-zinc-900/80 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="p-1.5 rounded-lg bg-[#FE5000]/20 text-[#FE5000]">
                  <VideocameraRecordBoldDuotoneIcon className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-sm sm:text-base">
                    {selectedVideo.title}
                  </h3>
                  <p className="text-[11px] text-[#FE5000] font-mono-code uppercase">
                    {selectedVideo.tag} • {selectedVideo.metric}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setSelectedVideo(null)}
                className="p-2 rounded-xl bg-white/5 hover:bg-white/15 text-zinc-400 hover:text-white transition-colors cursor-pointer"
              >
                <CloseCircleBoldDuotoneIcon className="w-5 h-5" />
              </button>
            </div>

            {/* Video Player or Embed */}
            <div className="relative w-full aspect-video bg-black flex items-center justify-center">
              {selectedVideo.mp4Src ? (
                <video
                  src={selectedVideo.mp4Src}
                  controls
                  autoPlay
                  className="w-full h-full object-contain"
                />
              ) : (
                <iframe
                  src={`https://www.youtube.com/embed/${selectedVideo.youtubeId}?autoplay=1&rel=0`}
                  title={selectedVideo.title}
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

