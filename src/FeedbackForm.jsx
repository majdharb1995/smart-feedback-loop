import React, { useState } from 'react';
import { Star, Send, CheckCircle2, AlertCircle, MessageSquare, Sparkles, Languages } from 'lucide-react';

const FeedbackForm = () => {
  const [lang, setLang] = useState('ar'); 
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [email, setEmail] = useState('');
  const [telegram, setTelegram] = useState('');
  const [comment, setComment] = useState('');
  const [status, setStatus] = useState('idle');

  const BOT_USERNAME = 'N8NMajdhar1995feedbacBot';
  const N8N_WEBHOOK_URL = 'https://majdharb1995.app.n8n.cloud/webhook-test/feedback-receiver';

  const content = {
    ar: {
      title: "كيف كانت تجربتك؟",
      desc: "رأيك هو المحرك الأساسي لذكائنا الاصطناعي",
      emailLbl: "البريد",
      teleLbl: "تلغرام",
      msgLbl: "تعليقك المباشر",
      placeholderMsg: "اكتب تجربتك هنا...",
      btnSubmit: "إرسال التقييم الذكي",
      starErr: "يرجى اختيار التقييم بالنجوم أولاً",
      warn: "⚠️ تنبيه: لا توجد وسيلة تواصل!",
      sendAnon: "أرسل مجهولاً الآن",
      successTitle: "رائع جداً!",
      successDesc: "شكراً لمساهمتك في تطوير Smart Feedback Loop",
      giftTitle: "هدية التقييم:",
      giftHigh: "شكراً لثقتك! ادخل للبوت الآن للحصول على كود الحسم الخاص بك:",
      giftLow: "نحن نهتم برأيك، ادخل للبوت الآن ليتواصل معك الوكيل الذكي فوراً وحل المشكلة:",
      botBtn: "تفعيل البوت واستلام الكود",
      newFeed: "إرسال تقييم جديد؟"
    },
    en: {
      title: "How was your experience?",
      desc: "Your feedback fuels our AI engine",
      emailLbl: "Email",
      teleLbl: "Telegram",
      msgLbl: "Your Comment",
      placeholderMsg: "Write your experience here...",
      btnSubmit: "Send Smart Feedback",
      starErr: "Please select a star rating first",
      warn: "⚠️ Warning: No contact info!",
      sendAnon: "Send anonymously now",
      successTitle: "Awesome!",
      successDesc: "Thanks for contributing to Smart Feedback Loop",
      giftTitle: "Feedback Reward:",
      giftHigh: "Thanks for your trust! Join the bot now to get your discount code:",
      giftLow: "We value your input. Join the bot now for instant AI support:",
      botBtn: "Activate Bot & Get Code",
      newFeed: "Send new feedback?"
    }
  };

  const t = content[lang];

  // دالة تحسين الخط (أبيض مع تحديد أسود قوي)
  const labelStyle = "text-xl font-black text-white drop-shadow-[0_2px_2px_rgba(0,0,0,1)] mb-1 block";

  const handleSubmit = async (e, forceSubmit = false) => {
    if (e) e.preventDefault();
    if (rating === 0) return alert(t.starAlert || t.starErr);
    if (!email && !telegram && !forceSubmit) { setStatus('warning'); return; }

    setStatus('loading');
    const feedbackData = { email, telegram, rating, comment, timestamp: new Date().toISOString(), source: 'smart_feedback_system' };

    try {
      const response = await fetch(N8N_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(feedbackData),
      });
      if (response.ok) { setStatus('success'); } 
      else { throw new Error('Failed'); }
    } catch (error) {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 3000);
    }
  };

  const isAr = lang === 'ar';

  if (status === 'success') {
    return (
      <div className="max-w-md mx-auto p-8 bg-white/20 backdrop-blur-xl rounded-[2rem] shadow-[0_8px_32px_0_rgba(31,38,135,0.37)] border border-white/20 text-center animate-in fade-in zoom-in duration-500" dir={isAr ? "rtl" : "ltr"}>
        <div className="bg-green-400/20 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 border border-green-400/50">
          <CheckCircle2 className="w-12 h-12 text-green-400" />
        </div>
        <h2 className="text-3xl font-black text-white mb-2">{t.successTitle}</h2>
        <p className="text-blue-100 mb-8">{t.successDesc}</p>
        <div className={`bg-white/10 backdrop-blur-md p-6 rounded-2xl mb-6 border border-white/10 ${isAr ? 'text-right' : 'text-left'}`}>
          <div className={`flex items-center mb-3 text-blue-300 font-bold ${isAr ? '' : 'flex-row-reverse justify-end'}`}>
            <Sparkles className={`w-5 h-5 ${isAr ? 'ml-2' : 'mr-2'}`} />
            <span>{t.giftTitle}</span>
          </div>
          <p className="text-white text-sm mb-4 leading-relaxed">{rating >= 4 ? t.giftHigh : t.giftLow}</p>
          <a href={`https://t.me/${BOT_USERNAME}`} target="_blank" rel="noopener noreferrer" className="w-full py-4 bg-gradient-to-r from-blue-500 to-cyan-400 text-white rounded-xl font-black flex items-center justify-center hover:scale-[1.02] transition-all shadow-lg">{t.botBtn}</a>
        </div>
        <button onClick={() => { setStatus('idle'); setRating(0); setEmail(''); setTelegram(''); setComment(''); }} className="text-white/60 hover:text-white transition-colors text-sm underline">{t.newFeed}</button>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto relative" dir={isAr ? "rtl" : "ltr"}>
      <button type="button" onClick={() => setLang(isAr ? 'en' : 'ar')} className="absolute -top-12 left-0 right-0 mx-auto w-max flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20 text-white font-bold text-xs hover:bg-white/20 transition-all z-50">
        <Languages className="w-4 h-4" />
        {isAr ? "English" : "العربية"}
      </button>

      <div className="p-8 bg-white/10 backdrop-blur-xl rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.3)] border border-white/20 relative overflow-hidden">
        <div className="absolute -top-24 -left-24 w-48 h-48 bg-blue-500/30 rounded-full blur-3xl"></div>
        
        <div className="mb-10 text-center relative z-10">
          <div className="inline-block px-4 py-1 bg-blue-500/20 rounded-full text-blue-300 text-xs font-bold mb-3 border border-blue-500/30">SMART FEEDBACK V2</div>
          <h2 className="text-3xl font-black text-white tracking-tight">{t.title}</h2>
          <p className="text-blue-100/70 mt-2 text-sm">{t.desc}</p>
        </div>

        <form onSubmit={(e) => handleSubmit(e)} className="space-y-6 relative z-10">
          <div className={`flex justify-center space-x-2 ${isAr ? 'space-x-reverse' : ''} mb-4`}>
            {[1, 2, 3, 4, 5].map((star) => (
              <button key={star} type="button" className="transition-all duration-300 transform hover:scale-125 hover:-rotate-12 focus:outline-none" onClick={() => setRating(star)} onMouseEnter={() => setHover(star)} onMouseLeave={() => setHover(0)}>
                <Star className={`w-11 h-11 transition-all duration-300 ${ (hover || rating) >= star ? 'fill-yellow-400 text-yellow-400 drop-shadow-[0_0_15px_rgba(250,204,21,0.6)]' : 'text-white/20' }`} />
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              {/* التعديل هنا: حجم أكبر، لون أبيض، تحديد أسود */}
              <label className={labelStyle}>{t.emailLbl}</label>
              <input type="email" dir="ltr" className="w-full px-4 py-3 bg-white/40 border border-white/20 rounded-2xl focus:ring-2 focus:ring-blue-400 transition-all outline-none text-gray-900 font-bold placeholder:text-gray-500 text-sm" placeholder="mail@me.com" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div className="space-y-2">
              {/* التعديل هنا: حجم أكبر، لون أبيض، تحديد أسود */}
              <label className={labelStyle}>{t.teleLbl}</label>
              <input type="text" dir="ltr" className="w-full px-4 py-3 bg-white/40 border border-white/20 rounded-2xl focus:ring-2 focus:ring-blue-400 transition-all outline-none text-gray-900 font-bold placeholder:text-gray-500 text-sm" placeholder="@user" value={telegram} onChange={(e) => setTelegram(e.target.value)} />
            </div>
          </div>

          <div className="space-y-2">
            {/* التعديل هنا: حجم أكبر، لون أبيض، تحديد أسود */}
            <label className={labelStyle}>{t.msgLbl}</label>
            <textarea required className={`w-full px-4 py-4 bg-white/40 border border-white/20 rounded-2xl h-28 resize-none focus:ring-2 focus:ring-blue-400 transition-all outline-none text-gray-900 font-bold placeholder:text-gray-500 text-sm ${isAr ? 'text-right' : 'text-left'}`} placeholder={t.placeholderMsg} value={comment} onChange={(e) => setComment(e.target.value)} />
          </div>

          {status === 'warning' && (
            <div className="p-4 text-xs text-amber-200 border border-amber-500/30 rounded-2xl bg-amber-500/10 animate-pulse flex flex-col items-center text-center">
              <p className="font-bold mb-1">{t.warn}</p>
              <button type="button" onClick={() => handleSubmit(null, true)} className="underline font-black hover:text-white">{t.sendAnon}</button>
            </div>
          )}

          <button type="submit" disabled={status === 'loading'} className={`w-full py-5 rounded-2xl font-black text-white flex items-center justify-center transition-all shadow-2xl overflow-hidden group relative ${status === 'loading' ? 'bg-blue-800' : 'bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 active:scale-95'}`}>
            {status === 'loading' ? <div className="animate-spin rounded-full h-6 w-6 border-4 border-white/30 border-t-white"></div> : <span className="relative z-10 flex items-center gap-2">{t.btnSubmit} <Send className={`w-5 h-5 transform ${isAr ? '-rotate-45' : 'rotate-180'}`} /></span>}
          </button>
        </form>
      </div>

      <div className="mt-6 text-center text-white/40 font-bold text-[10px] tracking-[0.2em] uppercase">
        © 2026 Designed & Built by majd harb
      </div>
    </div>
  );
};

export default FeedbackForm;