import { useState, useEffect, useMemo } from 'react';

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [isGameOpen, setIsGameOpen] = useState(false);

  // Generate stars once to prevent flickering on re-renders
  // Use fewer stars on mobile for better performance
  const stars = useMemo(() => {
    const isMobile = window.innerWidth < 640;
    const starCount = isMobile ? 20 : 50;
    
    return Array.from({ length: starCount }).map(() => ({
      width: Math.random() * 2 + 1,
      height: Math.random() * 2 + 1,
      top: Math.random() * 60,
      left: Math.random() * 100,
      opacity: Math.random() * 0.7 + 0.3,
      duration: Math.random() * 3 + 2,
      delay: Math.random() * 2,
    }));
  }, []);

  // Lock body scroll when game modal is open (iOS compatible)
  useEffect(() => {
    if (isGameOpen) {
      // For iOS Safari, we need to prevent scroll differently
      const scrollY = window.scrollY;
      document.body.style.position = 'fixed';
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = '100%';
      document.body.style.overflow = 'hidden';
      
      return () => {
        document.body.style.position = '';
        document.body.style.top = '';
        document.body.style.width = '';
        document.body.style.overflow = '';
        window.scrollTo(0, scrollY);
      };
    }
  }, [isGameOpen]);

  // Track active section on scroll - highlight when section is centered
  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('section[id]');
      const viewportCenter = window.innerHeight / 2;
      
      let closestSection = 'home';
      let minDistance = Infinity;

      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        const sectionCenter = rect.top + rect.height / 2;
        const distance = Math.abs(sectionCenter - viewportCenter);

        if (distance < minDistance) {
          minDistance = distance;
          closestSection = section.id;
        }
      });

      setActiveSection(closestSection);
    };

    // Initial check
    handleScroll();

    // Add scroll listener with throttle
    let ticking = false;
    const throttledScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', throttledScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', throttledScroll);
    };
  }, []);

  const schedule = [
    { day: 'Понедельник', activity: 'Отдых', time: null, icon: '😴' },
    { day: 'Вторник', activity: 'Отдых', time: null, icon: '😴' },
    { day: 'Среда', activity: 'Средовые сессионки', time: '21:00 МСК', icon: '🎮' },
    { day: 'Четверг', activity: 'Отдых', time: null, icon: '😴' },
    { day: 'Пятница', activity: 'Стримы прохождений', time: '20:00 МСК', icon: '🎯' },
    { day: 'Суббота', activity: 'Стримы прохождений / Киностримы', time: '19:00 / 18:00 МСК', icon: '🎬' },
    { day: 'Воскресенье', activity: 'Стримы прохождений', time: '18:00 МСК', icon: '🏆' },
  ];

  const streamChannels = [
    { name: 'Twitch', url: 'https://www.twitch.tv/saint_nisko', icon: 'fa-brands fa-twitch', color: '#9146FF', isSvg: false },
    { name: 'VK Video Live', url: 'https://live.vkvideo.ru/saint_nisko', icon: 'fa-brands fa-vk', color: '#0077FF', isSvg: false },
    { name: 'Goodgame', url: 'https://goodgame.ru/Saint_Nisko', icon: '', color: '#FF6B00', isSvg: true },
  ];

  const socialLinks = [
    { name: 'Telegram', url: 'https://t.me/ro1eplayground', icon: 'fa-brands fa-telegram', color: '#26A5E4' },
    { name: 'Discord', url: 'https://discord.gg/urWuRkdKcm', icon: 'fa-brands fa-discord', color: '#5865F2' },
    { name: 'Threads', url: 'https://www.threads.com/@saintnisko', icon: 'fa-brands fa-threads', color: '#ffffff' },
    { name: 'Instagram', url: 'https://www.instagram.com/', icon: 'fa-brands fa-instagram', color: '#E4405F' },
  ];

  const podcastLinks = [
    { name: 'Mave', url: 'https://mave.stream/painfulexp', icon: 'fa-solid fa-podcast', color: '#3B82F6' },
    { name: 'Яндекс. Музыка', url: 'https://music.yandex.ru/album/27499725', icon: 'fa-solid fa-music', color: '#FFCC00' },
    { name: 'Звук', url: 'https://zvuk.com/podcast/31403125', icon: 'fa-solid fa-headphones', color: '#10B981' },
  ];

  return (
    <div className="min-h-screen bg-dark-bg text-white font-sans relative overflow-x-hidden" style={{ minHeight: '100dvh' }}>
      {/* Background effects */}
      <div className="fixed inset-0 pointer-events-none">
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-dark-bg via-dark-surface to-dark-bg opacity-90" />
        {/* Stars */}
        <div className="absolute inset-0">
          {stars.map((star, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-white"
              style={{
                width: `${star.width}px`,
                height: `${star.height}px`,
                top: `${star.top}%`,
                left: `${star.left}%`,
                opacity: star.opacity,
                animation: `glowPulse ${star.duration}s ease-in-out infinite`,
                animationDelay: `${star.delay}s`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-dark-bg/95 sm:bg-dark-bg/80 sm:backdrop-blur-md border-b border-neon-purple/30" style={{ paddingTop: 'env(safe-area-inset-top)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <img
                src="https://static-cdn.jtvnw.net/jtv_user_pictures/3b4fe4c2-fdf9-498a-aff5-01c15668254a-profile_image-300x300.png"
                alt="Saint Nisko"
                className="w-10 h-10 rounded-full border-2 border-neon-purple shadow-[0_0_10px_rgba(176,38,255,0.5)]"
                loading="eager"
                decoding="async"
              />
              <span className="text-sm text-gray-400 hidden sm:block">Saint Nisko</span>
            </div>
            <div className="hidden md:flex items-center space-x-6">
              {['home', 'streams', 'schedule', 'social', 'podcast', 'bonus'].map((section) => (
                <a
                  key={section}
                  href={`#${section}`}
                  onClick={() => setActiveSection(section)}
                  className={`relative text-sm uppercase tracking-wider transition-all duration-300 hover:text-neon-purple ${
                    activeSection === section ? 'text-neon-purple neon-text' : 'text-gray-300'
                  }`}
                >
                  {section === 'home' ? 'Главная' : 
                   section === 'streams' ? 'Стримы' :
                   section === 'schedule' ? 'Расписание' :
                   section === 'social' ? 'Соцсети' :
                   section === 'podcast' ? 'Подкаст' : 'Бонус'}
                  {activeSection === section && (
                    <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-neon-purple shadow-[0_0_8px_rgba(176,38,255,0.8)]" />
                  )}
                </a>
              ))}
            </div>
            {/* Mobile menu - right aligned */}
            <div className="md:hidden flex items-center space-x-4 ml-auto">
              {['streams', 'schedule', 'social', 'podcast'].map((section) => (
                <a
                  key={section}
                  href={`#${section}`}
                  className="text-lg text-gray-400 hover:text-neon-purple transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
                  aria-label={section === 'streams' ? 'Стримы' : section === 'schedule' ? 'Расписание' : section === 'social' ? 'Соцсети' : 'Подкаст'}
                >
                  {section === 'streams' ? '📺' : section === 'schedule' ? '📅' : section === 'social' ? '🌐' : <i className="fa-solid fa-microphone"></i>}
                </a>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative flex flex-col items-center justify-center pt-16" style={{ minHeight: '100dvh' }}>
        {/* Retro Sun */}
        <div className="relative mb-8 pointer-events-none">
          <div className="retro-sun w-48 h-48 sm:w-64 sm:h-64 animate-float" />
          {/* Sun glow - disabled on mobile for performance */}
          <div className="hidden sm:block absolute inset-0 w-48 h-48 sm:w-64 sm:h-64 rounded-full bg-neon-purple/20 blur-3xl" />
        </div>

        {/* Title */}
        <h1 className="font-black text-center mb-4 px-2" style={{ fontSize: 'clamp(18px, 5vw, 86px)', maxWidth: '100%' }}>
          <span className="gradient-text" style={{ whiteSpace: 'nowrap' }}>ROLEPLAYGROUND</span>
        </h1>
        
        <p className="text-lg sm:text-xl text-center mb-8 max-w-2xl px-4">
          <span className="text-neon-purple">Игровая площадка</span>{' '}
          <span className="text-neon-blue">для любых ролей</span>
        </p>

        {/* CTA Buttons */}
        <div className="relative z-10 flex flex-wrap gap-4 justify-center px-4">
          <a
            href="#streams"
            className="px-8 py-3 bg-neon-purple/20 border border-neon-purple rounded-full text-neon-purple font-bold uppercase tracking-wider hover:bg-neon-purple/40 transition-all duration-300 animate-border-glow"
          >
            Смотреть стримы
          </a>
          <a
            href="#schedule"
            className="px-8 py-3 bg-transparent border border-neon-blue/50 rounded-full text-neon-blue font-bold uppercase tracking-wider hover:bg-neon-blue/20 hover:border-neon-blue transition-all duration-300"
          >
            Расписание
          </a>
        </div>

        {/* Scroll indicator - hidden on mobile */}
        <div className="hidden sm:block absolute bottom-8 left-1/2 -translate-x-1/2 animate-float pointer-events-none">
          <div className="w-6 h-10 border-2 border-neon-purple/50 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-neon-purple rounded-full animate-pulse" />
          </div>
        </div>

  {/* Retro grid floor */}
  <div className="absolute bottom-0 left-0 right-0 h-48 overflow-hidden opacity-30 pointer-events-none">
    <div className="retro-grid w-full h-full" />
  </div>      </section>

      {/* Streams Section */}
      <section id="streams" className="relative py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl sm:text-5xl font-bold text-center mb-4 neon-text">
            📺 СТРИМЫ
          </h2>
          <p className="text-gray-400 text-center mb-12 text-lg">
            Выбери платформу и присоединяйся к стриму
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {streamChannels.map((channel) => (
              <a
                key={channel.name}
                href={channel.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative bg-dark-card/80 border border-neon-purple/30 rounded-2xl p-8 text-center card-hover transition-all duration-300 backdrop-blur-sm"
              >
                <div className="absolute inset-0 bg-gradient-to-b from-neon-purple/5 to-transparent rounded-2xl" />
                <div className="relative z-10">
                  <div
                    className="w-20 h-20 mx-auto mb-6 rounded-full flex items-center justify-center text-3xl transition-all duration-300 group-hover:scale-110"
                    style={{ backgroundColor: channel.color + '20', boxShadow: `0 0 20px ${channel.color}40` }}
                  >
                    {channel.isSvg ? (
                      <svg viewBox="0 0 64 64" className="w-10 h-10" fill="none" xmlns="http://www.w3.org/2000/svg">
                        {/* Gamepad body */}
                        <path d="M12 28c0-6 4-10 10-10h20c6 0 10 4 10 10v8c0 6-4 12-10 12h-4l-3-4h-6l-3 4h-4c-6 0-10-6-10-12v-8z" fill={channel.color} opacity="0.9"/>
                        {/* D-pad */}
                        <rect x="18" y="27" width="3" height="9" rx="1" fill="#0a0014"/>
                        <rect x="15" y="30" width="9" height="3" rx="1" fill="#0a0014"/>
                        {/* Buttons */}
                        <circle cx="42" cy="28" r="2" fill="#0a0014"/>
                        <circle cx="46" cy="32" r="2" fill="#0a0014"/>
                        <circle cx="42" cy="36" r="2" fill="#0a0014"/>
                        <circle cx="38" cy="32" r="2" fill="#0a0014"/>
                        {/* GG text */}
                        <text x="32" y="50" textAnchor="middle" fontSize="8" fontWeight="bold" fill={channel.color}>GG</text>
                      </svg>
                    ) : (
                      <i className={`${channel.icon}`} style={{ color: channel.color }} />
                    )}
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-white group-hover:text-neon-purple transition-colors">
                    {channel.name}
                  </h3>
                  <p className="text-gray-400 text-sm">Смотреть стрим →</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Schedule Section */}
      <section id="schedule" className="relative py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl sm:text-5xl font-bold text-center mb-4 neon-text">
            📅 РАСПИСАНИЕ
          </h2>
          <p className="text-gray-400 text-center mb-12 text-lg">
            Еженедельное расписание стримов
          </p>

          <div className="space-y-4">
            {schedule.map((item, index) => (
              <div
                key={item.day}
                className={`relative bg-dark-card/60 border rounded-xl p-5 sm:p-6 backdrop-blur-sm transition-all duration-300 hover:translate-x-2 ${
                  item.time
                    ? 'border-neon-purple/50 hover:border-neon-purple hover:shadow-[0_0_15px_rgba(176,38,255,0.3)]'
                    : 'border-gray-700/30 opacity-60'
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <div className="flex items-center gap-4">
                    <span className="text-2xl">{item.icon}</span>
                    <div>
                      <h3 className={`font-bold text-lg ${item.time ? 'text-white' : 'text-gray-500'}`}>
                        {item.day}
                      </h3>
                      <p className={`text-sm ${item.time ? 'text-neon-purple' : 'text-gray-600'}`}>
                        {item.activity}
                      </p>
                    </div>
                  </div>
                  {item.time && (
                    <div className="flex items-center gap-3">
                      <span className="text-neon-blue font-mono font-bold text-lg">
                        {item.time}
                      </span>
                      {item.day === 'Суббота' ? (
                        <div className="flex gap-2">
                          <a href="https://www.twitch.tv/saint_nisko" target="_blank" rel="noopener noreferrer" 
                            className="flex items-center justify-center px-3 py-1 min-h-[32px] bg-neon-purple/20 border border-neon-purple/50 rounded-full text-xs text-neon-purple hover:bg-neon-purple/40 transition-all">
                            Twitch
                          </a>
                          <a href="https://live.vkvideo.ru/saint_nisko" target="_blank" rel="noopener noreferrer"
                            className="flex items-center justify-center px-3 py-1 min-h-[32px] bg-blue-500/20 border border-blue-500/50 rounded-full text-xs text-blue-400 hover:bg-blue-500/40 transition-all">
                            VK
                          </a>
                        </div>
                      ) : (
                        <a href="https://www.twitch.tv/saint_nisko" target="_blank" rel="noopener noreferrer"
                          className="flex items-center justify-center px-3 py-1 min-h-[32px] bg-neon-purple/20 border border-neon-purple/50 rounded-full text-xs text-neon-purple hover:bg-neon-purple/40 transition-all">
                          Смотреть →
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
          
          {/* Schedule note */}
          <div className="mt-8 text-center">
            <p className="text-gray-400 text-sm">
              <span className="text-neon-purple">📢</span>{' '}
              Актуальное расписание публикуется в{' '}
              <a 
                href="https://t.me/ro1eplayground" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-neon-blue hover:underline transition-all"
              >
                Telegram
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* Social Section */}
      <section id="social" className="relative py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl sm:text-5xl font-bold text-center mb-4 neon-text">
            🌐 СОЦИАЛЬНЫЕ СЕТИ
          </h2>
          <p className="text-gray-400 text-center mb-12 text-lg">
            Будь на связи — подписывайся и общайся
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col items-center gap-3 bg-dark-card/60 border border-gray-700/30 rounded-2xl p-6 card-hover transition-all duration-300 backdrop-blur-sm"
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center text-2xl transition-all duration-300 group-hover:scale-110 group-hover:rotate-6"
                  style={{ backgroundColor: social.color + '20', boxShadow: `0 0 15px ${social.color}30` }}
                >
                  <i className={`${social.icon}`} style={{ color: social.color }} />
                </div>
                <span className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors">
                  {social.name}
                </span>
              </a>
            ))}
          </div>

          {/* Blog section */}
          <div className="mt-16">
            <h3 className="text-2xl font-bold text-center mb-8">
              <span className="neon-text-blue">✍️ БЛОГ</span>
            </h3>
            <div className="bg-dark-card/60 border border-neon-blue/30 rounded-2xl p-8 backdrop-blur-sm">
              <div className="flex flex-col sm:flex-row items-center gap-6">
                <div className="w-16 h-16 rounded-full bg-neon-blue/20 flex items-center justify-center text-3xl flex-shrink-0">
                  📝
                </div>
                <div className="text-center sm:text-left">
                  <h4 className="text-xl font-bold mb-2">
                    <span className="text-neon-purple">Следи</span>{' '}
                    <span className="text-neon-blue">за новостями</span>
                  </h4>
                  <p className="text-gray-400 mb-4">
                    Все анонсы, новости и интересные посты — в нашем Telegram-канале
                  </p>
                  <a
                    href="https://t.me/ro1eplayground"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-2 bg-neon-blue/20 border border-neon-blue/50 rounded-full text-neon-blue font-medium hover:bg-neon-blue/40 transition-all"
                  >
                    <i className="fa-brands fa-telegram" />
                    Перейти в Telegram
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Podcast Section - Болезненный Опыт */}
      <section id="podcast" className="relative py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl sm:text-5xl font-bold text-center mb-4 neon-text">
            🎙️ БОЛЕЗНЕННЫЙ ОПЫТ
          </h2>
          <p className="text-gray-400 text-center mb-12 text-lg">
            Здесь говорят о том, что влияет, и о том, на что влияют...
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {podcastLinks.map((podcast) => (
              <a
                key={podcast.name}
                href={podcast.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col items-center gap-4 bg-dark-card/60 border border-gray-700/30 rounded-2xl p-8 card-hover transition-all duration-300 backdrop-blur-sm"
              >
                <div
                  className="w-20 h-20 rounded-full flex items-center justify-center text-3xl transition-all duration-300 group-hover:scale-110"
                  style={{ backgroundColor: podcast.color + '20', boxShadow: `0 0 20px ${podcast.color}40` }}
                >
                  <i className={`${podcast.icon}`} style={{ color: podcast.color }} />
                </div>
                <div className="text-center">
                  <h3 className="text-lg font-bold mb-2 text-white group-hover:text-neon-purple transition-colors">
                    {podcast.name}
                  </h3>
                  <p className="text-gray-400 text-sm">Слушать подкаст →</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Bonus Section - Ridge Racer */}
      <section id="bonus" className="relative py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl sm:text-5xl font-bold text-center mb-4 neon-text">
            🏎️ БОНУС
          </h2>
          <p className="text-gray-400 text-center mb-12 text-lg">
            Специальная плюшка для настоящих фанатов
          </p>

          <div className="relative bg-dark-card/90 sm:bg-dark-card/80 sm:backdrop-blur-sm border-2 border-neon-purple/50 rounded-3xl p-8 sm:p-12 overflow-hidden animate-border-glow">
            {/* Background decoration - simplified for mobile */}
            <div className="hidden sm:block absolute top-0 right-0 w-64 h-64 bg-neon-purple/10 rounded-full blur-3xl" />
            <div className="hidden sm:block absolute bottom-0 left-0 w-48 h-48 bg-neon-blue/10 rounded-full blur-3xl" />
            
            <div className="relative z-10 text-center">
              <div className="mb-6 w-full">
                <img 
                  src="https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/11a10a01-ac23-4fea-ad5a-b51f53084159/d6bfbjl-b90c0c87-e297-439e-9195-759ba1c0be61.png/v1/fill/w_1529,h_523/ridge_racer_logo_by_ringostarr39_d6bfbjl-pre.png?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7ImhlaWdodCI6Ijw9MTAyNiIsInBhdGgiOiIvZi8xMWExMGEwMS1hYzIzLTRmZWEtYWQ1YS1iNTFmNTMwODQxNTkvZDZiZmJqbC1iOTBjMGM4Ny1lMjk3LTQzOWUtOTE5NS03NTliYTFjMGJlNjEucG5nIiwid2lkdGgiOiI8PTMwMDAifV1dLCJhdWQiOlsidXJuOnNlcnZpY2U6aW1hZ2Uub3BlcmF0aW9ucyJdfQ.EVIKD6UaGiZfEd5dTmsxK_-d5TiOjuABITMXK2tOezw"
                  alt="Ridge Racer Logo"
                  className="w-full max-w-full sm:max-w-[400px] h-auto mx-auto object-contain"
                  loading="lazy"
                  style={{ 
                    filter: 'drop-shadow(0 0 15px rgba(176, 38, 255, 0.4))',
                    willChange: 'auto'
                  }}
                />
              </div>
              <p className="text-lg mb-2">
                <span className="text-neon-purple">Легендарная</span>{' '}
                <span className="text-neon-blue">аркадная гонка</span>{' '}
                <span className="text-neon-purple">прямо в браузере!</span>
              </p>
              <p className="text-gray-500 text-sm mb-8">
                Классика PSX, которая не нуждается в представлении. Почувствуй скорость ретровейва!
              </p>
              
              <button
                onClick={() => setIsGameOpen(true)}
                className="inline-flex items-center gap-3 px-10 py-4 bg-gradient-to-r from-neon-purple to-neon-blue rounded-full text-white font-bold text-lg uppercase tracking-wider hover:scale-105 transition-transform duration-300 shadow-[0_0_30px_rgba(176,38,255,0.5)] hover:shadow-[0_0_50px_rgba(0,240,255,0.8)] cursor-pointer"
              >
                <i className="fa-solid fa-play" />
                Играть сейчас
              </button>
              
              <div className="mt-8 flex flex-wrap items-center justify-center gap-2 sm:gap-4 text-xs sm:text-sm text-gray-500">
                <span className="flex items-center gap-1 whitespace-nowrap">
                  <i className="fa-solid fa-globe text-neon-blue" />
                  Браузерная версия
                </span>
                <span className="hidden sm:inline text-gray-700">•</span>
                <span className="flex items-center gap-1 whitespace-nowrap">
                  <i className="fa-solid fa-clock text-neon-purple" />
                  Без установки
                </span>
                <span className="hidden sm:inline text-gray-700">•</span>
                <span className="flex items-center gap-1 whitespace-nowrap">
                  <i className="fa-solid fa-heart text-neon-blue" />
                  Бесплатно
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Game Modal */}
      {isGameOpen && (
        <div className="fixed inset-0 z-[100] sm:flex sm:items-center sm:justify-center sm:p-4">
          {/* Backdrop - simplified for mobile */}
          <div
            className="absolute inset-0 bg-black/95 sm:bg-black/90 sm:backdrop-blur-sm"
            onClick={() => setIsGameOpen(false)}
          />
          
          {/* Modal Content - Full screen on mobile, centered on desktop */}
          <div className="relative w-full h-full sm:h-auto sm:max-h-[95vh] sm:max-w-5xl bg-dark-card sm:border-2 border-neon-purple sm:rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(176,38,255,0.5)] animate-border-glow flex flex-col z-10">
            {/* Header */}
            <div className="flex items-center justify-between px-3 sm:px-6 py-3 sm:py-4 bg-dark-surface border-b border-neon-purple/30 flex-shrink-0" style={{ paddingTop: 'calc(env(safe-area-inset-top) + 0.75rem)' }}>
              <div className="flex items-center gap-2 sm:gap-3">
                <span className="text-xl sm:text-2xl">🏎️</span>
                <h3 className="text-sm sm:text-lg font-bold neon-text">RIDGE RACER</h3>
                <span className="text-xs text-gray-500 hidden sm:inline">PlayStation Classic</span>
              </div>
              <button
                onClick={() => setIsGameOpen(false)}
                className="w-10 h-10 rounded-full bg-red-500/20 border border-red-500/50 flex items-center justify-center text-red-400 hover:bg-red-500/40 hover:text-white transition-all duration-300 flex-shrink-0"
                aria-label="Закрыть"
              >
                <i className="fa-solid fa-xmark text-lg" />
              </button>
            </div>
            
            {/* Game iframe - Takes remaining space */}
            <div className="relative w-full bg-black flex-1 sm:flex-none" style={{ minHeight: '400px', height: 'calc(100dvh - 140px)' }}>
              <iframe
                src="https://www.retrogames.cc/embed/41555-ridge-racer.html"
                className="absolute top-0 left-0 w-full h-full border-0"
                allowFullScreen
                title="Ridge Racer - RetroGames"
                style={{ border: 'none' }}
              />
            </div>
            
            {/* Footer info - Hidden on mobile for more game space */}
            <div className="hidden sm:flex flex-col px-4 py-3 bg-dark-surface border-t border-neon-purple/30 flex-shrink-0 gap-2">
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 w-full text-xs text-gray-500">
                <span className="flex items-center gap-1 whitespace-nowrap">
                  <i className="fa-solid fa-keyboard text-neon-blue" />
                  <span className="hidden md:inline">Управление - в разделе "Controls Settings"</span>
                  <span className="md:hidden">Управление в Controls Settings</span>
                </span>
                <span className="flex items-center gap-1 whitespace-nowrap">
                  <i className="fa-solid fa-expand text-neon-pink" />
                  Приятной игры
                </span>
              </div>
              <div className="flex justify-end w-full">
                <a
                  href="https://www.retrogames.cc/psx-games/ridge-racer.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-gray-500 hover:text-neon-purple transition-colors whitespace-nowrap"
                >
                  Открыть в новой вкладке →
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="relative py-12 px-4 border-t border-neon-purple/20" style={{ paddingBottom: 'calc(3rem + env(safe-area-inset-bottom))' }}>
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col items-center gap-6">
            {/* Logo */}
            <div className="text-xl sm:text-3xl font-black neon-text text-center px-4">ROLEPLAYGROUND</div>
            
            {/* Social icons */}
            <div className="flex items-center gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-dark-card border border-gray-700/50 flex items-center justify-center hover:border-neon-purple hover:shadow-[0_0_10px_rgba(176,38,255,0.5)] transition-all duration-300"
                >
                  <i className={`${social.icon} text-sm`} style={{ color: social.color }} />
                </a>
              ))}
            </div>

            {/* Stream links */}
            <div className="flex flex-wrap items-center justify-center gap-4 text-sm">
              {streamChannels.map((channel) => (
                <a
                  key={channel.name}
                  href={channel.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-500 hover:text-neon-purple transition-colors"
                >
                  {channel.name}
                </a>
              ))}
            </div>

            {/* Copyright */}
            <div className="text-gray-600 text-sm text-center">
              <p>© 2026 Saint Nisko. Все права защищены.</p>
              <p className="mt-1 text-xs text-gray-700">Сделано с 💜 в стиле ретровейв</p>
            </div>
          </div>
        </div>

        {/* Bottom grid effect */}
        <div className="absolute bottom-0 left-0 right-0 h-24 overflow-hidden opacity-20">
          <div className="retro-grid w-full h-full" />
        </div>
      </footer>
    </div>
  );
}

export default App;
