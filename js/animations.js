/**
 * NEXUS - Premium GSAP Text Animation Suite
 * Handles dynamic letter/word splitting, scroll reveals, counter count-ups,
 * and hover animations across the entire application.
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Ensure GSAP is loaded, otherwise exit gracefully
  if (typeof gsap === 'undefined') {
    console.warn('GSAP is not loaded. NEXUS animations bypassed.');
    return;
  }

  // Register ScrollTrigger plugin if available
  if (typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
  }

  // 2. Inject Required CSS Styles dynamically
  const style = document.createElement('style');
  style.textContent = `
    .gsap-split-container {
      display: inline;
    }
    .gsap-word-wrapper {
      display: inline-block;
      overflow: hidden;
      vertical-align: bottom;
      line-height: 1.2;
    }
    .gsap-word {
      display: inline-block;
      transform-origin: bottom left;
    }
    .gsap-char-wrapper {
      display: inline-block;
      overflow: hidden;
      vertical-align: bottom;
    }
    .gsap-char {
      display: inline-block;
      transform-origin: center bottom;
      backface-visibility: hidden;
    }
    .gsap-nav-wrapper {
      display: inline-block;
      position: relative;
      overflow: hidden;
      vertical-align: bottom;
    }
    .gsap-nav-layer-1, .gsap-nav-layer-2 {
      display: inline-block;
    }
  `;
  document.head.appendChild(style);

  // 3. Robust DOM Text Splitter Utility
  function splitText(element, type = 'words') {
    if (!element) return;
    
    // Process text nodes recursively to preserve HTML tags and layouts (like <br/>, <strong>, etc.)
    const splitNodes = (node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        const text = node.textContent;
        const parent = node.parentNode;
        if (!text.trim()) return;
        
        const container = document.createElement('span');
        container.className = 'gsap-split-container';
        
        if (type === 'words') {
          // Split by words, preserving whitespace
          const words = text.split(/(\s+)/);
          words.forEach(word => {
            if (word.trim() === '') {
              container.appendChild(document.createTextNode(word));
            } else {
              const wordSpan = document.createElement('span');
              wordSpan.className = 'gsap-word-wrapper';
              
              const innerSpan = document.createElement('span');
              innerSpan.className = 'gsap-word';
              innerSpan.textContent = word;
              
              wordSpan.appendChild(innerSpan);
              container.appendChild(wordSpan);
            }
          });
        } else if (type === 'chars') {
          // Split by characters, preserving word spacing
          const words = text.split(/(\s+)/);
          words.forEach(word => {
            if (word.trim() === '') {
              container.appendChild(document.createTextNode(word));
            } else {
              const wordWrapper = document.createElement('span');
              wordWrapper.className = 'gsap-word-wrapper';
              wordWrapper.style.whiteSpace = 'nowrap';
              
              for (let i = 0; i < word.length; i++) {
                const charSpan = document.createElement('span');
                charSpan.className = 'gsap-char-wrapper';
                
                const innerChar = document.createElement('span');
                innerChar.className = 'gsap-char';
                innerChar.textContent = word[i];
                
                charSpan.appendChild(innerChar);
                wordWrapper.appendChild(charSpan);
              }
              container.appendChild(wordWrapper);
            }
          });
        }
        
        parent.replaceChild(container, node);
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        // Skip code script/style tags and already split containers
        if (node.tagName === 'SCRIPT' || 
            node.tagName === 'STYLE' || 
            node.classList.contains('gsap-split-container') ||
            node.classList.contains('gsap-nav-wrapper')) {
          return;
        }
        const children = Array.from(node.childNodes);
        children.forEach(splitNodes);
      }
    };
    
    splitNodes(element);
  }

  // 4. Hero Section Interactive Carousel Animations
  const heroSlides = document.querySelectorAll('.hero-slide');
  function animateHeroSlide(slide) {
    if (!slide) return;
    
    const chars = slide.querySelectorAll('.gsap-char');
    const words = slide.querySelectorAll('.gsap-word');
    const tag = slide.querySelector('.hero-tag');
    const author = slide.querySelector('.hero-meta-author');
    const cta = slide.querySelector('.btn-hero-cta');
    
    // Kill running tweens on these nodes
    gsap.killTweensOf([chars, words, tag, author, cta]);
    
    // Preset starting state
    gsap.set(chars, { y: '110%', rotateX: -75, opacity: 0 });
    gsap.set(words, { y: '110%', opacity: 0 });
    gsap.set([tag, author, cta], { y: 24, opacity: 0 });
    
    const tl = gsap.timeline();
    tl.to(tag, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' })
      .to(chars, {
        y: '0%',
        rotateX: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.015,
        ease: 'back.out(1.1)'
      }, '-=0.45')
      .to(words, {
        y: '0%',
        opacity: 1,
        duration: 0.75,
        stagger: 0.01,
        ease: 'power3.out'
      }, '-=0.6')
      .to([author, cta], {
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power3.out'
      }, '-=0.55');
  }

  // Split and setup hero carousel elements
  if (heroSlides.length > 0) {
    heroSlides.forEach(slide => {
      const h1 = slide.querySelector('h1');
      const summary = slide.querySelector('.hero-summary');
      if (h1) splitText(h1, 'chars');
      if (summary) splitText(summary, 'words');
    });

    // Intercept global hero carousel switch trigger to fire our GSAP animations
    const originalHeroGoToSlide = window.heroGoToSlide;
    if (typeof originalHeroGoToSlide === 'function') {
      window.heroGoToSlide = function(index) {
        originalHeroGoToSlide(index);
        const activeSlide = document.querySelectorAll('.hero-slide')[index];
        if (activeSlide) {
          animateHeroSlide(activeSlide);
        }
      };
    }
  }

  // 5. ScrollTrigger Headings & Section Titles
  if (typeof ScrollTrigger !== 'undefined') {
    // Reveal section titles (Word Slide up)
    const sectionTitles = document.querySelectorAll('.section-title, .widget-title, .saved-header h1, .feed-header h1, .history-header h1, .settings-header h1');
    sectionTitles.forEach(title => {
      splitText(title, 'words');
      const words = title.querySelectorAll('.gsap-word');
      
      gsap.fromTo(words, 
        { y: '105%' },
        {
          y: '0%',
          duration: 0.8,
          stagger: 0.04,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: title,
            start: 'top 88%',
            toggleActions: 'play none none none'
          }
        }
      );
    });

    // Reveal main page headings H2s (Character Flip up)
    const pageHeadings = document.querySelectorAll('h2:not(.section-title):not(.footer-brand h2)');
    pageHeadings.forEach(h2 => {
      splitText(h2, 'chars');
      const chars = h2.querySelectorAll('.gsap-char');
      
      gsap.fromTo(chars,
        { y: '110%', rotateX: -65, opacity: 0 },
        {
          y: '0%',
          rotateX: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.012,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: h2,
            start: 'top 85%',
            toggleActions: 'play none none none'
          }
        }
      );
    });

    // Reveal standard paragraph contents
    const textParagraphs = document.querySelectorAll('.about-text p, .contact-info p, .opinion-card p, .service-card p, .blog-card p, .podcast-card-body p, .article-item-body p, .footer-brand p, .welcome-header p, .feed-header p');
    textParagraphs.forEach(p => {
      gsap.fromTo(p,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: p,
            start: 'top 92%',
            toggleActions: 'play none none none'
          }
        }
      );
    });
  }

  // 6. Interactive Stats Counters Count-Up
  function animateCounter(el) {
    const rawText = el.textContent.trim();
    // Extract digits and decimals
    const digits = rawText.replace(/[^0-9.]/g, '');
    const targetVal = parseFloat(digits);
    if (isNaN(targetVal)) return;
    
    // Preserve any currency symbols, percentages, or trailing plus/units
    const prefix = rawText.match(/^[^\d]*/)[0] || '';
    const suffix = rawText.match(/[^\d.]*$/)[0] || '';
    const hasDecimals = digits.includes('.');
    
    const obj = { value: 0 };
    gsap.to(obj, {
      value: targetVal,
      duration: 2.0,
      ease: 'power2.out',
      onUpdate: () => {
        let valString = hasDecimals ? obj.value.toFixed(1) : Math.floor(obj.value);
        if (targetVal >= 1000 && !hasDecimals) {
          valString = Math.floor(obj.value).toLocaleString();
        }
        el.textContent = prefix + valString + suffix;
      }
    });
  }

  // Setup stat counters trigger
  const statNumbers = document.querySelectorAll('.stat-item h3, .stat-value, .stat-card h3');
  if (statNumbers.length > 0 && typeof ScrollTrigger !== 'undefined') {
    statNumbers.forEach(stat => {
      ScrollTrigger.create({
        trigger: stat,
        start: 'top 92%',
        onEnter: () => animateCounter(stat),
        once: true
      });
    });
  }

  // 7. Interactive Navigation Hover Slide-up Ripples
  const navLinks = document.querySelectorAll('.nav-links a, .mobile-menu a:not(.btn-login-mobile):not(.btn-subscribe-mobile)');
  navLinks.forEach(link => {
    const text = link.textContent.trim();
    if (!text) return;
    
    // Clear and build hover nodes
    link.innerHTML = '';
    
    const wrapper = document.createElement('span');
    wrapper.className = 'gsap-nav-wrapper';
    
    const layer1 = document.createElement('span');
    layer1.className = 'gsap-nav-layer-1';
    
    const layer2 = document.createElement('span');
    layer2.className = 'gsap-nav-layer-2';
    layer2.style.position = 'absolute';
    layer2.style.left = '0';
    layer2.style.top = '100%';
    layer2.style.color = 'var(--red)';
    
    for (let char of text) {
      const span1 = document.createElement('span');
      span1.style.display = 'inline-block';
      span1.textContent = char === ' ' ? '\u00A0' : char;
      layer1.appendChild(span1);
      
      const span2 = document.createElement('span');
      span2.style.display = 'inline-block';
      span2.textContent = char === ' ' ? '\u00A0' : char;
      layer2.appendChild(span2);
    }
    
    wrapper.appendChild(layer1);
    wrapper.appendChild(layer2);
    link.appendChild(wrapper);
    
    // Hook GSAP Tweens to mouseover/mouseleave
    link.addEventListener('mouseenter', () => {
      gsap.to(layer1.children, {
        y: '-100%',
        duration: 0.35,
        stagger: 0.015,
        ease: 'power2.inOut'
      });
      gsap.to(layer2.children, {
        y: '-100%',
        duration: 0.35,
        stagger: 0.015,
        ease: 'power2.inOut'
      });
    });
    
    link.addEventListener('mouseleave', () => {
      gsap.to(layer1.children, {
        y: '0%',
        duration: 0.35,
        stagger: 0.015,
        ease: 'power2.inOut'
      });
      gsap.to(layer2.children, {
        y: '0%',
        duration: 0.35,
        stagger: 0.015,
        ease: 'power2.inOut'
      });
    });
  });

  // 8. Trigger Initial Hero Animation (after loader completes)
  setTimeout(() => {
    const activeHeroSlide = document.querySelector('.hero-slide.active');
    if (activeHeroSlide) {
      animateHeroSlide(activeHeroSlide);
    }
  }, 2200); // 2000ms loader time + 200ms grace period
});
