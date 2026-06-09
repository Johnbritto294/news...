$file = "features.html"
$content = [System.IO.File]::ReadAllText($file)

# The broken section starts after the last correct line before corruption
$oldBlock = '.footer-social a{width:34px;height:34px;border:1px solid #333;display:flex;align-items:center;justify-content:center;font-size:13px;color:rgba(255,255,255,.5);text-decoration:none;transition:all .2s}'

$newBlock = @'
.footer-social a{width:34px;height:34px;border:1px solid #333;display:flex;align-items:center;justify-content:center;font-size:13px;color:rgba(255,255,255,.5);text-decoration:none;transition:all .2s}
.footer-social a:hover{background:var(--red);border-color:var(--red);color:var(--white)}
.footer-col h4{font-family:'Bebas Neue',sans-serif;font-size:18px;letter-spacing:2px;margin-bottom:20px;padding-bottom:12px;border-bottom:1px solid #222}
.footer-col ul{list-style:none;display:flex;flex-direction:column;gap:10px}
.footer-col ul li a{font-size:13px;color:rgba(255,255,255,.5);text-decoration:none;transition:color .2s;display:flex;align-items:center;gap:6px}
.footer-col ul li a:hover{color:var(--white)}
.footer-col ul li a::before{content:'→';font-size:10px;opacity:0;transition:.2s;margin-right:-10px}
.footer-col ul li a:hover::before{opacity:1;margin-right:0}
.footer-bottom{border-top:1px solid #1a1a2a;padding:24px 0;display:flex;align-items:center;justify-content:space-between}
.footer-bottom p{font-size:11px;color:#444;letter-spacing:.5px}
.footer-bottom nav{display:flex;gap:20px}
.footer-bottom nav a{font-size:11px;color:#444;text-decoration:none;transition:color .2s}
.footer-bottom nav a:hover{color:var(--red)}

/* CATEGORIES TICKER */
.categories-ticker{background:var(--ink);padding:0;border-top:3px solid var(--red);border-bottom:3px solid var(--red);overflow:hidden;position:relative}
.cat-scroll{display:flex;gap:0;animation:catScroll 25s linear infinite;white-space:nowrap}
.cat-scroll span{font-family:'Bebas Neue',sans-serif;font-size:15px;letter-spacing:3px;color:rgba(255,255,255,0.8);transition:all .25s;cursor:pointer;flex-shrink:0;padding:14px 28px;border-right:1px solid rgba(255,255,255,0.1)}
.cat-scroll span:hover{color:var(--red);background:rgba(232,32,12,0.12);letter-spacing:4px}
.cat-scroll .dot{color:var(--red);font-size:10px;vertical-align:middle;opacity:0.5}
@keyframes catScroll{0%{transform:translateX(0)}100%{transform:translateX(-50%)}}

/* BREAKING NEWS */
.breaking-badge{display:inline-flex;align-items:center;gap:8px;background:var(--red);color:var(--white);font-size:9px;font-weight:700;letter-spacing:2px;text-transform:uppercase;padding:5px 12px;margin-bottom:12px}
.breaking-dot{width:6px;height:6px;background:var(--white);border-radius:50%;animation:blink 1s infinite}
@keyframes blink{0%,100%{opacity:1}50%{opacity:0}}

/* ENTRANCE ANIMATIONS - progressive enhancement */
.js-animate .reveal{opacity:0;transform:translateY(30px);transition:all .7s cubic-bezier(.25,.8,.25,1)}
.js-animate .reveal.visible{opacity:1;transform:translateY(0)}
.js-animate .reveal-left{opacity:0;transform:translateX(-30px);transition:all .7s cubic-bezier(.25,.8,.25,1)}
.js-animate .reveal-left.visible{opacity:1;transform:translateX(0)}
.js-animate .reveal-right{opacity:0;transform:translateX(30px);transition:all .7s cubic-bezier(.25,.8,.25,1)}
.js-animate .reveal-right.visible{opacity:1;transform:translateX(0)}
.js-animate .reveal-scale{opacity:0;transform:scale(.95);transition:all .7s cubic-bezier(.25,.8,.25,1)}
.js-animate .reveal-scale.visible{opacity:1;transform:scale(1)}
.delay-1{transition-delay:.1s}
.delay-2{transition-delay:.2s}
.delay-3{transition-delay:.3s}
.delay-4{transition-delay:.4s}
.delay-5{transition-delay:.5s}

/* 3D TILT EFFECT */
.tilt-3d{transform-style:preserve-3d;transition:transform .4s ease}

/* BACKGROUND ANIMATION */
.bg-anim{position:relative;overflow:hidden}
.bg-anim::before{content:'';position:absolute;width:600px;height:600px;background:radial-gradient(circle,rgba(232,32,12,.04) 0%,transparent 70%);border-radius:50%;top:-200px;right:-200px;animation:bgFloat 8s ease-in-out infinite}
.bg-anim::after{content:'';position:absolute;width:400px;height:400px;background:radial-gradient(circle,rgba(212,160,23,.04) 0%,transparent 70%);border-radius:50%;bottom:-100px;left:-100px;animation:bgFloat 10s ease-in-out infinite reverse}
@keyframes bgFloat{0%,100%{transform:translate(0,0)}50%{transform:translate(30px,-20px)}}

/* RESPONSIVE */
@media(max-width:1100px){
  .featured-bento{grid-template-columns:1fr}
  .featured-sidebar{flex-direction:row;flex-wrap:wrap}
  .featured-side-card{min-width:240px}
  .featured-h-row{grid-template-columns:repeat(2,1fr)}
  .footer-grid{grid-template-columns:1fr 1fr;gap:40px}
}
@media(max-width:900px){
  .container{padding:0 20px}
  .nav-inner{padding:0 20px;height:70px !important}
  .nav-logo img{height:50px !important}
  .nav-logo{margin-left:0 !important}
  .nav-links{display:none}
  .hamburger{display:flex}
  .nav-right .btn-login, .nav-right .btn-subscribe {display:none}
  .mobile-menu{top:70px}
  .hero{grid-template-columns:1fr;grid-template-rows:auto auto auto}
  .hero-main{grid-row:1;min-height:55vw}
  .hero-side{min-height:40vw}
  .articles-layout{grid-template-columns:1fr}
  .about-grid{grid-template-columns:1fr;gap:40px}
  .contact-grid{grid-template-columns:1fr;gap:40px}
  .featured-bento{grid-template-columns:1fr}
  .featured-h-row{grid-template-columns:1fr 1fr}
  .opinion-grid{grid-template-columns:1fr}
  .podcast-grid{grid-template-columns:1fr}
  .services-grid{grid-template-columns:1fr 1fr}
  .blog-grid{grid-template-columns:1fr 1fr}
  .video-grid{grid-template-columns:1fr}
}
@media(max-width:600px){
  .featured-h-row{grid-template-columns:1fr}
  .stats-grid{grid-template-columns:repeat(2,1fr)}
  .editors-picks-grid{grid-template-columns:1fr}
  .trending-grid{grid-template-columns:1fr}
  .featured-grid{grid-template-columns:1fr}
  .featured-row{grid-template-columns:1fr}
  .services-grid{grid-template-columns:1fr}
  .blog-grid{grid-template-columns:1fr}
  .form-row{grid-template-columns:1fr}
  .footer-grid{grid-template-columns:1fr}
  .magazine-grid{grid-template-columns:1fr}
  .podcast-card{grid-template-columns:1fr}
  .podcast-card-thumb img{width:100%;height:200px}
}'@

# Find where the bad block starts (after .footer-social a{...}) and ends (before /* MICRO INTERACTIONS */)
$startMarker = '.footer-social a{width:34px;height:34px;border:1px solid #333;display:flex;align-items:center;justify-content:center;font-size:13px;color:rgba(255,255,255,.5);text-decoration:none;transition:all .2s}'
$endMarker = '/* MICRO INTERACTIONS */'

$startIdx = $content.IndexOf($startMarker)
$endIdx = $content.IndexOf($endMarker)

if ($startIdx -lt 0) { Write-Host "ERROR: start marker not found"; exit 1 }
if ($endIdx -lt 0) { Write-Host "ERROR: end marker not found"; exit 1 }

Write-Host "Found start at byte $startIdx, end at byte $endIdx"

$before = $content.Substring(0, $startIdx)
$after = $content.Substring($endIdx)

$newContent = $before + $newBlock + "`r`n`r`n" + $after

[System.IO.File]::WriteAllText($file, $newContent, [System.Text.Encoding]::UTF8)
Write-Host "Done! CSS restored successfully."
