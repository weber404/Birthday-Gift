import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, RotateCcw } from "lucide-react";

const sceneNames = ["Envelope", "Pickup line", "Flowers", "Mango", "Kurti", "Baal mithai", "Aloo", "Baarish", "Sarcasm", "Her photos", "Swans", "Teddy", "Kittens", "Chocolates", "Moon promise", "Cake", "Birthday", "Shayari", "Postcards", "Always"];
const sceneCopy = [
  "I made you a tiny universe with care, because you deserve to feel cherished—not just on your birthday, but in all the ordinary moments too.",
  "Are you a magician? Because whenever you appear, the whole room gets warmer—and somehow my sarcasm starts behaving itself.",
  "You care for flowers, trees, and every little piece of nature. That gentleness is one of the many reasons I respect you so deeply.",
  "Agar tum fruit hoti, toh kya hoti? Tum aam hoti—kyunki woh sabki chaheti hoti hai, bilkul tumhari tarah.",
  "Agar tum kapda hoti, toh kya hoti? Tum kurti hoti—kyunki kurti mein tum bahut khubsurat lagti ho.",
  "Agar tum koi sweet hoti, toh kya hoti? Tum baal mithai hoti—kyunki woh har jagah nahi milti; tumhari tarah bilkul rare.",
  "Agar tum sabzi hoti, toh kya hoti? Tum aloo hoti—kyunki tum har situation mein bahut adjustable ho.",
  "Agar tum mausam hoti, toh kya hoti? Tum baarish hoti—kyunki tumhare aate hi har taraf hariyali chha jaati hai.",
  "You are sunshine, flowers, and a little ‘I am not angry’—a beautifully fierce heart I will always listen to, respect, and gently make smile.",
  "Every version of you deserves tenderness: the bright one, the thoughtful one, the laughing one, and the quiet one who still makes the whole frame feel beautiful.",
  "Like swans, we can look graceful from far away and still paddle through the chaos together—with patience, respect, and a lot of laughter.",
  "This teddy bear has one job: stay close. I have the same promise—with care, honest apologies, snacks, and a safe place for your heart.",
  "Even kittens know it: you are cute, clever, soft-hearted, and wonderfully yourself. You never have to pretend around me.",
  "I brought chocolates because the moon was out of stock—but I will keep finding small, thoughtful ways to make your day sweeter.",
  "When the night gets heavy, look up. Somewhere under the same moon, I am cheering for you, listening without judgment, and staying close.",
  "Layer by layer, this cake is built like my promise: sweet, patient, and made with the care to celebrate every part of you.",
  "Happy birthday to the girl who makes nature feel brighter, kindness feel stronger, sarcasm feel flirtier, and ordinary days feel worth celebrating.",
  "Tumhari tareef mein lafz bhi bachche jaise ho jaate hain—seedhe, meethe, aur tumhari muskaan jaise bilkul masoom.",
  "A few little postcards from a future filled with flowers, laughter, adventures, honest conversations, and a love that always makes room for your dreams.",
  "I will never leave you alone in any situation. I will respect your dreams, protect your peace, listen to your anger, celebrate your softness, and choose you in the hard moments too. Always, Vish ♥",
];
const prompts = ["tap the little envelope", "show me another line", "water the next thought", "meet the mango", "see the kurti", "taste the rare sweetness", "meet the adjustable one", "bring the rain", "survive my sarcasm", "look at her little moments", "let the swans gossip", "hug the bear", "meet the tiny chaos", "open the chocolate box", "look up with me", "build the birthday magic", "release the balloons", "read this little shayari", "turn one more postcard", "keep this little world"];
const assets = {
  swan: "/local-assets/swan.png",
  teddy: "/local-assets/teddy.jpg",
  chocolate: "/local-assets/chocolates.jpg",
  kitten: "/local-assets/kitten.jpg",
};

function useTyping(text: string, speed = 34) {
  const [value, setValue] = useState("");
  useEffect(() => { setValue(""); let i = 0; const timer = window.setInterval(() => { i += 1; setValue(text.slice(0, i)); if (i >= text.length) window.clearInterval(timer); }, speed); return () => window.clearInterval(timer); }, [text, speed]);
  return value;
}
function Emojis({ scene }: { scene: number }) {
  const set = useMemo(() => ["🌸", "♥", "✨", "🌷", "💫", "🫶", "🎀", "🌙", "💌", "🦢", "🍫", "😌"], []);
  return <div className="emoji-rain" aria-hidden="true">{set.map((x, i) => <span key={`${scene}-${i}`} style={{ left: `${(i * 29 + scene * 11) % 100}%`, animationDelay: `${i * .35}s`, animationDuration: `${6 + i % 4}s` }}>{x}</span>)}</div>;
}
function Balloons() { return <div className="big-balloons" aria-hidden="true">{["🎈", "🎈", "🎈", "🎈", "🎈", "🎈"].map((x, i) => <span key={i} style={{ left: `${5 + i * 17}%`, animationDelay: `${i * .35}s` }}>{x}</span>)}</div>; }
function ImageScene({ src, alt, className = "" }: { src: string; alt: string; className?: string }) { return <div className={`asset-stage ${className}`}><img src={src} alt={alt} /></div>; }

export default function Home() {
  const [scene, setScene] = useState(0);
  const [cakeStage, setCakeStage] = useState(0);
  const typed = useTyping(sceneCopy[scene], scene === 0 ? 40 : 28);
  const go = (next: number) => setScene(Math.max(0, Math.min(19, next)));
  const advance = () => go(scene === 19 ? 0 : scene + 1);
  const cakeAction = () => { if (cakeStage < 4) setCakeStage(cakeStage + 1); else advance(); };

  return <main className={`surprise-app fifteen-story scene-${scene}`}>
    <div className="noise-layer" /><Emojis scene={scene}/><div className="care-ribbon" aria-hidden="true">care&nbsp;&nbsp;•&nbsp;&nbsp;respect&nbsp;&nbsp;•&nbsp;&nbsp;softness&nbsp;&nbsp;•&nbsp;&nbsp;always</div>{scene === 16 && <Balloons/>}
    <header className="site-header"><button className="wordmark" onClick={() => go(0)}><span className="wordmark-mark">V</span><span>for Vartika</span></button><div className="header-actions"><span className="header-note">the deluxe Care-letter edition</span></div></header>
    <div className="progress-rail">{sceneNames.map((name, i) => <button key={name} className={`progress-item ${scene === i ? "is-active" : ""} ${scene > i ? "is-past" : ""}`} onClick={() => go(i)} aria-label={name}><span className="progress-dot"/><span className="progress-label">{name}</span></button>)}</div>

    <section className="screen-stage"><div className="screen-panel expanded-panel">
      {scene === 0 && <div className="opening-layout"><div className="opening-copy"><p className="eyebrow">01 / sealed with a Care</p><p className="tiny-kicker">A story for the girl who makes every day softer</p><h1>Hi, <em>Vartika</em><span className="heart-superscript">♥</span></h1><p className="opening-description">{typed}<span className="typing-cursor">|</span></p><button className="primary-button magic-button" onClick={advance}>💌 {prompts[0]}</button></div><div className="opening-art envelope-art"><div className="envelope"><div className="envelope-flap">♥</div><div className="envelope-paper">a little<br/><em>something</em></div></div><span className="orbit-note">open me ♡</span></div></div>}

      {scene === 1 && <div className="quote-scene peach-scene"><div className="quote-badge">💘</div><p className="eyebrow">02 / pickup line, but make it true</p><h2>Are you a<br/><em>calendar?</em></h2><div className="big-type">Because you make my days worth looking forward to.</div><p className="typed-support">{typed}<span>|</span></p><button className="pill-button" onClick={advance}>{prompts[1]} 💫</button></div>}

      {scene === 2 && <div className="nature-scene green-scene"><div className="nature-copy"><p className="eyebrow">03 / for the flower girl</p><h2>Wildflowers<br/><em>follow you.</em></h2><p className="typed-support">{typed}<span>|</span></p><div className="flower-row">🌷 🌼 🌻 🌺 🌿</div><button className="pill-button" onClick={advance}>{prompts[2]} 🌱</button></div><div className="garden-orbit"><span>🌸</span><span>🦋</span><span>🌿</span><span>🌼</span></div></div>}

      {scene === 3 && <div className="comparison-scene mango-page"><div className="comparison-copy"><p className="eyebrow">04 / fruit wali tareef</p><h2>Agar tum fruit hoti,<br/><em>toh aam hoti.</em></h2><p className="hindi-question">Agar tum fruit hoti toh kya hoti ??</p><p className="hindi-answer">Tum aam hoti kyuki wo sabka chaheeta hota hai..!!</p><button className="pill-button" onClick={advance}>{prompts[3]} 🥭</button></div><ImageScene src="/local-assets/mango.jpg" alt="A ripe mango" className="comparison-asset mango-asset"/></div>}

      {scene === 4 && <div className="comparison-scene kurti-page"><div className="comparison-copy"><p className="eyebrow">05 / kapdon wali tareef</p><h2>Agar tum kapda hoti,<br/><em>toh kurti hoti.</em></h2><p className="hindi-question">Agar tum kapda hoti toh tum kya hoti ??</p><p className="hindi-answer">Toh tum kurti hoti..kyuki tum kurti mein bahut khubsurat lagti ho..!!</p><button className="pill-button" onClick={advance}>{prompts[4]} 🌸</button></div><ImageScene src="/local-assets/kurti.jpg" alt="A colorful embroidered kurti" className="comparison-asset kurti-asset"/></div>}

      {scene === 5 && <div className="comparison-scene mithai-page"><div className="comparison-copy"><p className="eyebrow">06 / rare sweetness</p><h2>Agar tum sweet hoti,<br/><em>toh baal mithai hoti.</em></h2><p className="hindi-question">Agar tum koi sweet hoti toh kya hoti ??</p><p className="hindi-answer">Tum baal mithai hoti...kyuki woh har jagah nahi milti hai—it's really rare, just like you..!!</p><button className="pill-button" onClick={advance}>{prompts[5]} 🍬</button></div><ImageScene src="/local-assets/baal-mithai.jpg" alt="Traditional baal mithai" className="comparison-asset mithai-asset"/></div>}

      {scene === 6 && <div className="comparison-scene aloo-page"><div className="comparison-copy"><p className="eyebrow">07 / sabzi wali tareef</p><h2>Agar tum sabzi hoti,<br/><em>toh aloo hoti.</em></h2><p className="hindi-question">Agar tum sabji hoti toh kya hoti ??</p><p className="hindi-answer">Toh tum aloo hoti kyuki tum bahut adjustable ho—har situation mein fit, aur har dil ki favourite..!!</p><button className="pill-button" onClick={advance}>{prompts[6]} 🥔</button></div><ImageScene src="/local-assets/potato.jpg" alt="Fresh potatoes" className="comparison-asset aloo-asset"/></div>}

      {scene === 7 && <div className="comparison-scene rain-page"><div className="comparison-copy"><p className="eyebrow">08 / mausam wali tareef</p><h2>Agar tum mausam hoti,<br/><em>toh baarish hoti.</em></h2><p className="hindi-question">Aur tum mausam hoti toh kya hoti ??</p><p className="hindi-answer">Toh tum baarish hoti kyuki tumhare aate hi har taraf hariyali chha jaati hai..!!</p><button className="pill-button" onClick={advance}>{prompts[7]} 🌧️</button></div><ImageScene src="/local-assets/rain.jpg" alt="Green monsoon rain landscape" className="comparison-asset rain-asset"/></div>}

      {scene === 8 && <div className="sarcasm-scene lavender-scene"><div className="sarcasm-face">😌</div><p className="eyebrow">09 / tiny disclaimer</p><h2>Warning:<br/><em>adorably angry.</em></h2><p className="typed-support">{typed}<span>|</span></p><div className="sarcasm-cards"><span>“I’m fine.”</span><span>“Do whatever you want.”</span><span>“It’s okay.”</span></div><button className="pill-button" onClick={advance}>{prompts[8]} 😭</button></div>}

      {scene === 9 && <div className="photo-memory-scene"><div className="photo-memory-copy"><p className="eyebrow">10 / little pieces of you</p><h2>Every photo<br/><em>feels like home.</em></h2><p className="typed-support">{typed}<span>|</span></p><button className="pill-button" onClick={advance}>{prompts[9]} 📸</button></div><div className="memory-grid"><figure><img src="/local-assets/gallery-01.jpeg" alt="A little memory placeholder"/><figcaption>the smile that changes the weather</figcaption></figure><figure><img src="/local-assets/gallery-02.jpeg" alt="A favorite memory placeholder"/><figcaption>the moment I wish I could replay</figcaption></figure><figure><img src="/local-assets/gallery-03.jpeg" alt="A happy memory placeholder"/><figcaption>proof that ordinary days can glow</figcaption></figure><figure><img src="/local-assets/gallery-04.jpeg" alt="A sweet memory placeholder"/><figcaption>my favorite view, obviously</figcaption></figure></div></div>}

      {scene === 10 && <div className="asset-scene night-lake"><div className="asset-copy"><p className="eyebrow">11 / swan theory</p><h2>Graceful on top.<br/><em>Chaotic underneath.</em></h2><p className="typed-support">{typed}<span>|</span></p><button className="pill-button" onClick={advance}>{prompts[10]} 🦢</button></div><ImageScene src={assets.swan} alt="Two swans making a heart shape" className="swan-asset"/></div>}

      {scene === 11 && <div className="asset-scene teddy-scene"><div className="asset-copy"><p className="eyebrow">12 / bear with me</p><h2>Your personal<br/><em>cuddle department.</em></h2><p className="typed-support">{typed}<span>|</span></p><button className="pill-button" onClick={advance}>{prompts[11]} 🧸</button></div><ImageScene src={assets.teddy} alt="A teddy bear with flowers" className="teddy-asset"/></div>}

      {scene === 12 && <div className="asset-scene kitten-scene"><div className="asset-copy"><p className="eyebrow">13 / important research</p><h2>Science says<br/><em>you’re kitten me.</em></h2><p className="typed-support">{typed}<span>|</span></p><button className="pill-button" onClick={advance}>{prompts[12]} 🐱</button></div><ImageScene src={assets.kitten} alt="A kitten surrounded by flowers" className="kitten-asset"/></div>}

      {scene === 13 && <div className="asset-scene chocolate-scene"><div className="asset-copy"><p className="eyebrow">14 / emergency sweetness</p><h2>Life is short.<br/><em>Eat the chocolate.</em></h2><p className="typed-support">{typed}<span>|</span></p><button className="pill-button" onClick={advance}>{prompts[13]} 🍫</button></div><ImageScene src={assets.chocolate} alt="A heart-shaped box of chocolates" className="chocolate-asset"/></div>}

      {scene === 14 && <div className="moon-scene"><div className="moon"><span>🌙</span></div><p className="eyebrow">15 / after dark</p><h2>Even the moon<br/><em>knows I’m here.</em></h2><p className="typed-support">{typed}<span>|</span></p><div className="stars-line">✦ · ✧ · ✦ · ✧ · ✦</div><button className="pill-button" onClick={advance}>{prompts[14]} 🌌</button></div>}

      {scene === 15 && <div className="cake-scene"><div className="cake-copy"><p className="eyebrow">16 / build the wish</p><h2>One layer<br/><em>at a time.</em></h2><p className="typed-support">{typed}<span>|</span></p><button className="primary-button" onClick={cakeAction}>{cakeStage === 0 ? "add the first layer 🍰" : cakeStage === 1 ? "add the second layer 🍰" : cakeStage === 2 ? "add the cream 🍦" : cakeStage === 3 ? "light the candles 🕯️" : "make the wish ✨"}</button></div><div className={`three-layer-cake cake-stage-${cakeStage}`}><div className="cake-candles">{cakeStage >= 4 && "🕯️ 🕯️ 🕯️"}</div><div className="cake-cream cream-one"/><div className="cake-layer layer-one"/><div className="cake-cream cream-two"/><div className="cake-layer layer-two"/><div className="cake-cream cream-three"/><div className="cake-layer layer-three"/><div className="cake-plate"/></div></div>}

      {scene === 16 && <div className="birthday-balloons-scene"><p className="eyebrow">17 / now let the sky celebrate</p><div className="birthday-emoji">🎂 🎉 🎈 ✨</div><h2>Happy birthday,<br/><em>Vartika!</em></h2><p className="typed-support">{typed}<span>|</span></p><button className="primary-button" onClick={advance}>{prompts[16]} 🎈</button></div>}

      {scene === 17 && <div className="shayari-scene"><div className="shayari-moon">☾<span>✦</span></div><div className="shayari-copy"><p className="eyebrow">18 / tumhari tareef...</p><h2>Tumhari tareef<br/><em>mein...</em></h2><div className="shayari-card"><p>Malmal, Resham, khaddar Acha Lagta hai..!!<br/>Kuch bhi phno, Tum par acha lgta hai..!!<br/><br/>Mat rho mujhse, na gussa, na khafa , na naraz, mujhe nhi acha lgta hai..!!<br/>But haa sach me kbhi kbhi mujhe tmare sth, ladna acha lgta hai..♥<br/><br/>Itna acha shayd hi kuch lgta ho..<br/>jitna mujhe tmse btt karna, tmko dekhna, tmhe sunna, acha lgta hai..!!<br/><br/>Mujhko yuhi achi lagti rehna tum..<br/>Kyuki acha lgna, tum par acha lagta hai ♥</p><small>— tumhare liye, dil se</small></div><p className="typed-support shayari-note">{typed}<span>|</span></p><button className="pill-button" onClick={advance}>{prompts[17]} ✨</button></div></div>}

      {scene === 18 && <div className="postcards-scene"><p className="eyebrow">19 / from the future scrapbook</p><h2>Postcards from<br/><em>our little life.</em></h2><p className="typed-support">{typed}<span>|</span></p><div className="mini-postcards"><span>🌷 flower walks</span><span>🌲 nature escapes</span><span>🍰 cake crimes</span><span>🌙 late-night talks</span></div><button className="pill-button" onClick={advance}>{prompts[18]} 📮</button></div>}

      {scene === 19 && <div className="closing-layout"><div className="closing-orb">💖</div><p className="eyebrow">20 / the important part</p><h2>I’m staying for<br/><em>all of it.</em></h2><p className="closing-copy typed-support">{typed}<span>|</span></p><div className="promise-chips"><span>your peace matters</span><span>your dreams matter</span><span>you matter</span></div><div className="closing-signature">Happy Birthday, Vartika <span>♥</span><small>— Vish</small></div><button className="replay-button" onClick={() => go(0)}><RotateCcw size={15}/> start our little universe again</button></div>}
    </div></section>
    <footer className="site-footer"><button className="footer-nav" onClick={() => go(scene - 1)} disabled={scene === 0}><ArrowLeft size={15}/><span>peek back</span></button><span className="footer-counter">{String(scene + 1).padStart(2,"0")} <i>of</i> 20</span><button className="footer-nav footer-next" onClick={scene === 15 ? cakeAction : advance}><span>{scene === 15 ? "keep building" : scene === 19 ? "again" : "keep going"}</span><ArrowRight size={15}/></button></footer>
  </main>;
}
