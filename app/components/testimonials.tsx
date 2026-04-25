"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Play, Pause, Volume2, VolumeX } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Rajesh Patel",
    title: "Business Owner",
    location: "Mumbai",
    video: "/testimonials/1.mp4",
    thumbnail: "/testimonials/thumb1.jpg",
    quote: "Presidential Park exceeded my expectations. The location, amenities, and investment potential are unmatched."
  },
  {
    id: 2,
    name: "Priya Sharma",
    title: "IT Professional",
    location: "Pune",
    video: "/testimonials/2.mp4",
    thumbnail: "/testimonials/thumb2.jpg",
    quote: "Building my dream home here was the best decision. The serene environment and modern facilities are perfect."
  },
  {
    id: 3,
    name: "Amit Kumar",
    title: "Investor",
    location: "Delhi",
    video: "/testimonials/3.mp4",
    thumbnail: "/testimonials/thumb3.jpg",
    quote: "Excellent investment opportunity with great returns. The infrastructure and planning are top-notch."
  }
];

export default function Testimonials() {
  const [isVisible, setIsVisible] = useState(false);
  const [playingVideo, setPlayingVideo] = useState<number | null>(null);
  const [mutedVideos, setMutedVideos] = useState<Set<number>>(new Set());
  const sectionRef = useRef<HTMLElement>(null);
  const videoRefs = useRef<{ [key: number]: HTMLVideoElement }>({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handlePlayPause = (id: number) => {
    const video = videoRefs.current[id];
    if (!video) return;

    if (playingVideo === id) {
      video.pause();
      setPlayingVideo(null);
    } else {
      Object.values(videoRefs.current).forEach(v => v.pause());
      video.play();
      setPlayingVideo(id);
    }
  };

  const handleMuteToggle = (id: number) => {
    const video = videoRefs.current[id];
    if (!video) return;

    video.muted = !video.muted;
    setMutedVideos(prev => {
      const newSet = new Set(prev);
      if (video.muted) {
        newSet.add(id);
      } else {
        newSet.delete(id);
      }
      return newSet;
    });
  };

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="py-16 md:py-20 bg-gradient-to-b from-white to-[#F8F9FA]"
    >
      <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-1000 ease-out ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>

        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-old-standard-tt text-[#15243D] tracking-tight">
              Client Testimonials
            </h2>
          </div>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            Hear from our valued clients about their experience with Presidential Park
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="group"
            >
              <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100 hover:shadow-3xl transition-all duration-700 hover:-translate-y-3">
                {/* Video Container - Fixed 400px Height */}
                <div className="relative h-106 bg-gray-900 overflow-hidden">
                  <video
                    ref={(el) => {
                      if (el) videoRefs.current[testimonial.id] = el;
                    }}
                    className="w-full h-full object-cover"
                    src={testimonial.video}
                    onEnded={() => setPlayingVideo(null)}
                    playsInline
                    muted={false}
                  />
                  
                  {/* Video Overlay Controls */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500">
                    <div className="absolute bottom-8 left-8 right-8 flex items-center justify-between">
                      <button
                        onClick={() => handlePlayPause(testimonial.id)}
                        className="w-12 h-12 bg-white/95 backdrop-blur-md rounded-full flex items-center justify-center text-gray-900 hover:bg-white hover:scale-110 transition-all duration-300 shadow-2xl border border-white/20"
                      >
                        {playingVideo === testimonial.id ? (
                          <Pause size={16} />
                        ) : (
                          <Play size={16} className="ml-1" />
                        )}
                      </button>
                      
                      <div className="flex items-center gap-4">
                        <button
                          onClick={() => handleMuteToggle(testimonial.id)}
                          className="w-10 h-10 bg-white/95 backdrop-blur-md rounded-full flex items-center justify-center text-gray-900 hover:bg-white hover:scale-110 transition-all duration-300 shadow-xl border border-white/20"
                        >
                          {mutedVideos.has(testimonial.id) ? (
                            <VolumeX size={24} />
                          ) : (
                            <Volume2 size={24} />
                          )}
                        </button>
                        {/* <div className="bg-white/95 backdrop-blur-md rounded-full px-6 py-3 shadow-xl border border-white/20">
                          <span className="text-sm font-bold text-gray-900 uppercase tracking-wider">
                            {playingVideo === testimonial.id ? 'Playing' : 'Testimonial'}
                          </span>
                        </div> */}
                      </div>
                    </div>
                  </div>

                  {/* Play Button Overlay */}
                  {playingVideo !== testimonial.id && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="relative">
                        <div className="absolute inset-0 bg-[#FACB65] rounded-full blur-2xl opacity-50 animate-pulse"></div>
                        <button
                          onClick={() => handlePlayPause(testimonial.id)}
                          className="relative w-16 h-16 bg-gradient-to-br from-[#FACB65] to-[#D8AE51] rounded-full flex items-center justify-center text-[#15243D] hover:from-[#FACB65] hover:to-[#FACB65] transition-all duration-500 shadow-2xl hover:scale-110 border-2 border-white/30"
                        >
                          <Play size={24} className="ml-1" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>


      </div>
    </section>
  );
}
