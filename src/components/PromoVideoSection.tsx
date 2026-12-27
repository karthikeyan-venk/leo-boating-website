import { useState } from 'react';
import { MessageCircle, Play, Video } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { Reveal } from './Reveal';

interface PromoVideoSectionProps {
  onOpenBooking: (presetNote?: string) => void;
}

export function PromoVideoSection({ onOpenBooking }: PromoVideoSectionProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const { youtubeId, title, description } = SITE_CONFIG.promoVideo;
  const hasVideo = /^[a-zA-Z0-9_-]{11}$/.test(youtubeId.trim());

  return (
    <section id="video" className="bg-sand py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-5xl px-5 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <h2 className="text-[clamp(1.95rem,1.4rem+1.7vw,2.85rem)] font-bold leading-[1.08] tracking-[-0.02em] text-navy-900">
              Promotional Video
            </h2>
            <p className="mt-4 max-w-[54ch] text-base leading-[1.65] text-ink-muted">
              {hasVideo
                ? 'Press play to load the privacy-enhanced YouTube video.'
                : 'Reserved space for the official LEO Boating & Adventure video reel.'}
            </p>
          </div>
        </Reveal>

        <Reveal delayMs={40}>
          <div className="ocean-cinema-bg mt-8 overflow-hidden rounded-md border border-navy-900">
            {hasVideo ? (
              isLoaded ? (
                <div className="aspect-video w-full bg-navy-950">
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${youtubeId.trim()}?autoplay=1&rel=0`}
                    title={title}
                    className="h-full w-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    loading="lazy"
                  />
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setIsLoaded(true)}
                  aria-label={`Play promotional video: ${title}`}
                  className="group flex aspect-video w-full cursor-pointer flex-col items-center justify-center bg-navy-900 p-6 text-center text-white"
                >
                  <span className="flex h-16 w-16 items-center justify-center rounded-md bg-vermilion-600 text-white transition-colors group-hover:bg-vermilion-700 sm:h-20 sm:w-20">
                    <Play className="ml-1 h-7 w-7 fill-current sm:h-8 sm:w-8" aria-hidden="true" />
                  </span>
                  <span className="mt-5 font-display text-2xl font-bold text-white sm:text-3xl">
                    {title}
                  </span>
                  <span className="mt-2 text-xs font-medium text-brass-300">
                    Click to load video (YouTube privacy-enhanced mode)
                  </span>
                </button>
              )
            ) : (
              <div className="p-4 sm:p-6">
                <div className="flex flex-col items-start justify-between gap-6 border border-brass-300/35 px-6 py-10 text-white sm:flex-row sm:items-center sm:px-10 sm:py-14">
                  <div className="flex items-start gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-sm border border-brass-300/50 bg-navy-950 text-brass-300">
                      <Video className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-[clamp(1.4rem,1.15rem+0.6vw,1.8rem)] font-bold text-white">
                        Official video coming soon
                      </h3>
                      <p className="mt-2 max-w-[46ch] text-sm leading-relaxed text-white/80">
                        {description}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenBooking()}
                    className="press-feedback inline-flex min-h-[48px] shrink-0 cursor-pointer items-center justify-center gap-2 rounded-md bg-vermilion-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-vermilion-700"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Ask on WhatsApp</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
