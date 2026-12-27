// Bilingual labels selected from the iOS nodes_catalog_seed.json by topic count.
const updateDoor = (() => {
  const labels = [
    [["独立开发者 👨‍💻", "Isv"], ["绿茵场", "Soccer"], ["电影", "Movie"], ["Notion"], ["Oracle"], ["API"], ["职场话题", "Career"], ["Atom"], ["西安", "Xi'an"], ["不靠谱茶话会", "WTF"], ["全球工单系统", "Tickets"], ["前端开发", "Frontend"]],
    [["SSL"], ["算法", "Algorithm"], ["VPN"], ["剧集", "TV"], ["jQuery"], ["软件", "Software"], ["Google"], ["创造者", "Starter"], ["成都", "Chengdu"], ["怀旧游戏", "Retro Gaming"], ["Edge"], ["Minecraft"]],
    [["OpenAI"], ["分享发现", "Share"], ["移动开发", "Mobiledev"], ["Chamber"], ["数学", "Mathematics"], ["C++"], ["Kindle"], ["宽带症候群", "Broadband"], ["Flutter"], ["English"], ["Ruby"], ["Twitter"]],
    [["京东", "Jd"], ["Codex"], ["Solana"], ["南京", "Nanjing"], ["上海", "Shanghai"], ["微软", "Microsoft"], ["Steam"], ["编辑器", "Editors"], ["商业模式", "Business Model"], ["移民", "Immigration"], ["Telegram"], ["服务器", "Server"]],
    [["华为", "Huawei"], ["PHP"], ["IPv6"], ["ACG"], ["水深火热", "Flame War"], ["Spotify"], ["健康", "Fit"], ["Linux"], ["DeepSeek"], ["Apple"], ["硬件", "Hardware"], ["科技", "Technology"]],
    [["分享创造", "Create"], ["Blogger"], ["SSD"], ["生活", "Life"], ["MacBook"], ["耳机", "Earphone"], ["人工智能", "Aigc"], ["健身", "Fitness"], ["Python"], ["电动汽车", "EV"], ["Windows"], ["SSH"]],
    [["MIUI"], ["git"], ["Markdown"], ["NAS"], ["iPhone"], ["macOS"], ["CentOS"], ["哔哩哔哩", "Bilibili"], ["Vue.js"], ["Node.js"], ["PayPal"], ["DotA"]],
    [["北京", "Beijing"], ["分享邀请码", "Invitations"], ["DNS"], ["早睡早起身体好俱乐部", "Before Sunrise"], ["Vim"], ["区块链", "Blockchain"], ["Alfred"], ["NVIDIA"], ["加密货币", "Crypto"], ["随想", "Random"], ["Netflix"], ["梦", "Dream"]],
    [["Android"], ["编程", "Programming"], ["音乐", "Music"], ["知乎", "Zhihu"], ["Docker"], ["Bitcoin"], ["问与答", "Q&A"], ["智能家电", "Smart Home"], ["Dev"], ["iMac"], ["阅读", "Reading"], ["Firefox"]],
    [["DevOps"], ["Apple TV"], ["搜索引擎优化", "SEO"], ["信息安全", "Security"], ["小米", "Xiaomi"], ["酷工作", "Jobs"], ["支付宝", "Alipay"], ["输入法", "IME"], ["摄影", "Photograph"], ["产品经理茶话会", "PM"], ["求职", "CV"], ["VXNA"]],
    [["发音", "Pronunciation"], ["数据库", "Database"], ["Ubuntu"], ["Safari"], ["AdSense"], ["自言自语", "Autistic"], ["外包", "Outsourcing"], ["Blog"], ["React"], ["Flask"], ["生活方式", "Lifestyle"], ["饭否 API", "Fanfou API"]],
    [["配件", "Accessory"], ["Tesla"], ["Xcode"], ["Mac mini"], ["日记", "Diary"], ["Swift"], ["V2EX"], ["AirPods"], ["HTTP"], ["咖啡", "Coffee"], ["开源软件", "Open Source"], ["微博", "Weibo"]],
    [["浏览器", "Browsers"], ["4G"], ["云计算", "Cloud"], ["团购", "Groupon"], ["奇思妙想", "Ideas"], ["Pixel"], ["投资", "Invest"], ["OpenClaw"], ["Nexus"], ["副业", "Sidehustle"], ["Java"], ["CSS"]],
    [["Baby"], ["C"], ["装修", "Remodel"], ["OpenWrt"], ["MongoDB"], ["RSS"], ["调查", "Survey"], ["SONY"], ["骑行", "Bike"], ["Cursor"], ["计算机", "Computers"], ["互联网", "Internet"]],
    [["WordPress"], ["Diablo III"], ["iPad"], ["杭州", "Hangzhou"], ["深圳", "Shenzhen"], ["HTML"], ["PostgreSQL"], ["iDev"], ["Django"], ["App Store"], ["Angular"], ["NGINX"]],
    [["微信", "WeChat"], ["Rust"], ["GitHub"], ["跑步", "Running"], ["香港", "Hong Kong"], ["Podcast"], ["Claude"], ["教育", "Education"], ["Local LLM"], ["Cloudflare"], ["YouTube"], ["Faucet"]],
    [["视频技术", "Video Makers"], ["公司运营", "Inc"], ["MySQL"], ["JetBrains"], ["美酒与美食", "Taste"], ["程序员", "Programmer"], ["中州韻", "RIME"], ["远程工作", "Remote"], ["Evernote"], ["新手求助", "Newbie"], ["苏州", "Suzhou"], ["iGame"]],
    [["Dropbox"], ["长沙", "Changsha"], ["Coding"], ["Redis"], ["Kubernetes"], ["C#"], ["路由器", "Router"], ["TypeScript"], ["游戏", "Games"], ["情感问题", "Libido"], ["VMware"], ["汽车", "Car"]],
    [["然而并没有", "However"], ["Tornado"], ["日本", "Jp"], ["游戏开发", "Game Development"], ["Surge"], ["域名", "Domain Names"], ["字体排印", "Typography"], ["iCloud"], ["重庆", "Chongqing"], ["广州", "Guangzhou"], ["Linode"], ["设计", "Design"]],
    [["宠物", "Pet"], ["Electron"], ["CDN"], ["武汉", "Wuhan"], ["设计师", "Designer"], ["Chrome"], ["旅行", "Travel"], ["信用卡", "Credit Card"], ["机器学习", "Machine Learning"], ["云修电脑", "iFix"], ["iOS"], ["JavaScript"]]
  ];
  const section = document.querySelector('.guest');
  const wall = section.querySelector('.node-wall');
  const wings = [...wall.children];
  const rows = [];
  let previous, language;

  function populate(en) {
    rows.length = 0;
    wings.forEach((wing, side) => {
      wing.replaceChildren();
      labels.slice(side*10,side*10+10).forEach(group => {
        const row = document.createElement('div');
        group.forEach(([zh,eng],i) => {
          const chip = document.createElement('span');
          const color = (i*7 + rows.length*3 + (i%3)*rows.length) % 13;
          if (color < 6) chip.style.setProperty('--tint', ['#ffdc5e','#bff1da','#ffd2c0','#d7ddff','#bfe9ff','#ffdc5e'][color]);
          chip.textContent = en && eng ? eng : zh;
          row.append(chip);
        });
        wing.append(row);
        rows.push(row);
      });
    });
    language = en;
  }

  return (en, still) => {
    const rect = section.getBoundingClientRect();
    const vh = innerHeight;
    if (rect.top >= vh || rect.bottom <= 0) return;
    const progress = still ? 1 : (vh-rect.top)/rect.height;
    if (progress === previous && language === en) return;
    if (language !== en) populate(en);
    previous = progress;
    rows.forEach((row,i) => {
      const sign = i < 10 ? 1 : -1;
      const travel = (1-progress)*(8+(i*7)%13);
      row.style.transform = 'translate3d('+sign*(travel+1+(i%3)*.85)+'em,0,0)';
    });
  };
})();
