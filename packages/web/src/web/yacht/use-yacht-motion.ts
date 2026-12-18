import { useEffect, type RefObject } from 'react';
import { animate } from 'motion/mini';

const editorial = [
  'main :is(h1,h2):not(.ych-hero-copy *):not(dialog *)',
  '.ych-editorial > div > p',
  '.ych-editorial > .ych-photo-mark',
  '.ych-process > img',
  '.ych-tiles img',
  '.ych-product img',
  '.ych-story img',
  '.ych-division-block figure',
  '.ych-collection-photo img',
  '.ych-footer h2',
].join(',');

export function useYachtMotion(site: RefObject<HTMLDivElement | null>, location: string) {
  useEffect(() => {
    const root = site.current;
    if (!root || !('IntersectionObserver' in window)) return;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const running = new Set<ReturnType<typeof animate>>();
    let observer: IntersectionObserver | undefined;

    const stop = () => {
      observer?.disconnect();
      for (const animation of running) animation.complete();
      running.clear();
    };

    const play = (el: Element, frames: Parameters<typeof animate>[1], duration: number, delay = 0) => {
      const animation = animate(el, frames, { duration, delay, ease: [0.22, 1, 0.36, 1] });
      running.add(animation);
      void animation.then(() => running.delete(animation));
    };
    const revealHero = (el: Element, lead = false) => {
      const visual = el.querySelector(':scope > picture, :scope > img');
      if (visual) play(visual, { transform: [`scale(${lead ? 1.055 : 1.035})`, 'scale(1)'] }, lead ? 1.6 : 1.45);
      el.querySelectorAll('.ych-hero-copy > :is(.ych-kicker,h1,h2,p)').forEach((text, i) => {
        play(text, { opacity: [0.48, 1], transform: ['translateY(14px)', 'translateY(0)'] }, 0.7, 0.05 * i);
      });
    };

    if (!preference.matches) {
      const hero = root.querySelector('.ych-hero');
      const lead = hero && hero.getBoundingClientRect().top < window.innerHeight && !window.location.hash ? hero : null;
      observer = new IntersectionObserver(entries => {
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting || preference.matches) continue;
          observer?.unobserve(target);
          if (target.matches('.ych-hero')) {
            revealHero(target);
          } else {
            const offset = target.matches('img') ? 10 : 12;
            play(target, { opacity: [0.58, 1], transform: [`translateY(${offset}px)`, 'translateY(0)'] }, 0.62);
          }
        }
      }, { threshold: 0.18 });

      root.querySelectorAll(`${editorial}, .ych-hero`).forEach(el => {
        if (el !== lead) observer?.observe(el);
      });
      if (lead) revealHero(lead, true);
    }

    const onPreferenceChange = () => { if (preference.matches) stop(); };
    preference.addEventListener('change', onPreferenceChange);
    return () => {
      preference.removeEventListener('change', onPreferenceChange);
      stop();
    };
  }, [site, location]);
}