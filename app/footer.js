// A shared static template also works when the pages are opened via file://.
const siteFooter = document.querySelector('footer');
const pageDisclaimer = siteFooter.querySelector('.disclaimer');
siteFooter.innerHTML = `
    <svg class="footer-symbols" aria-hidden="true">
      <symbol id="external" viewBox="0 0 16 16"><path d="M3 13 13 3M4 3h9v9"/></symbol>
    </svg>
    <div class="credits">
      <a class="brand" href="#top"><img src="app/brand.webp" alt="">BV2EX</a>
      <span class="disclaimer" data-en="BV2EX is a redesigned third-party client with no affiliation to V2EX.">BV2EX 是一款重新设计的第三方客户端，与 V2EX 官方无隶属关系。</span>
      <div class="origin">
        <p><span data-en="One day, a discussion I was following suddenly disappeared. That’s how I discovered a little corner of V2EX called ">有一天，我一直追着看的帖子突然消失了。那时我才知道，V2EX 还有一个叫</span><span class="chip flame">Flame War</span><span data-en=".">的节点。</span></p>
        <p><span data-en="I wanted ">我想用</span><span class="echo"><span data-en="a better way to experience">更好的方式体验</span><svg viewBox="0 0 320 25" preserveAspectRatio="none" aria-hidden="true"><path fill="currentColor" d="M2 21Q127 -10 307 9Q332 15 302 15Q148 5 8 25Q-3 26 2 21"/></svg></span><span data-en=" V2EX. So I built one."> V2EX。于是，我动手做了 BV2EX。</span></p>
        <p data-en="It started as a PWA years ago.">几年前，我做出了第一版 BV2EX，那时它还是一款 PWA。</p>
      </div>
      <a class="developer" href="https://www.instagram.com/7nights/" lang="en">Developed by <b>@7nights</b> with <span class="heart">❤</span></a>
      <div class="feedback" lang="en">
        <span>Feedback</span>
        <a href="mailto:morethansean@gmail.com">morethansean@gmail.com<svg class="outbound" aria-hidden="true"><use href="#external"/></svg></a>
        <a href="https://github.com/7nights/get-v2ex/issues">GitHub Issues<svg class="outbound" aria-hidden="true"><use href="#external"/></svg></a>
      </div>
    </div>
    <div class="footer-links">
      <h3 lang="en">Explore</h3>
      <a class="repo" href="https://github.com/7nights/get-v2ex">
        <svg class="github-mark" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .3a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.24c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.21.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5.99.11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.24 2.87.12 3.17.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.48 5.92.43.37.81 1.1.81 2.22v3.32c0 .32.22.7.83.58A12 12 0 0 0 12 .3Z"/></svg>
        7nights/get-v2ex<svg class="outbound" aria-hidden="true"><use href="#external"/></svg>
      </a>
      <span class="caption" data-en="The original PWA">第一版 PWA 源码</span>
      <a class="repo" href="https://www.v2ex.com/t/564917">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h12a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3h-8l-6 3v-4a3 3 0 0 1-1-2V7a3 3 0 0 1 3-3Z M8 10h8m-8 4h5"/></svg>
        V2EX #564917<svg class="outbound" aria-hidden="true"><use href="#external"/></svg>
      </a>
      <span class="caption" data-en="The first announcement">当年的发布帖</span>
    </div>
    <div class="footer-links">
      <h3 lang="en">Support</h3>
      <a href="support.html" data-en="Support & FAQ">使用帮助与常见问题</a>
      <a href="privacy.html" data-en="Privacy">隐私政策</a>
      <a href="#top" data-en="Back to top ↑">回到顶部 ↑</a>
    </div>
  `;
if (pageDisclaimer) siteFooter.querySelector('.disclaimer').replaceWith(pageDisclaimer);
