/* ==========================================================================
   data.js - TOÀN BỘ NỘI DUNG của portfolio nằm ở đây (song ngữ vi / en).
   Khi chuyển sang ASP.NET Core MVC, file này chính là "model":
     - featured / other / jobs  ->  List<Project> / List<Job> (Model hoặc appsettings/JSON)
     - i18n                     ->  file Resource (.resx) hoặc JSON theo ngôn ngữ
   Mục có chữ [CẬP NHẬT] là thông tin giữ chỗ, hãy thay bằng thông tin thật.
   ========================================================================== */
window.PORTFOLIO = {
  email: 'bloomdang05@gmail.com',
  social: [
    { name: 'GitHub', url: 'https://github.com/Bloomdang', icon: 'github' },
    { name: 'itch.io', url: 'https://bloom-dang.itch.io/', icon: 'itch' },
    { name: 'Facebook', url: 'https://www.facebook.com/hoa.ang.541811', icon: 'facebook' },
  ],

  i18n: {
    vi: {
      skip: 'Chuyển đến nội dung',
      navAbout: 'Giới thiệu',
      navJobs: 'Hành trình',
      navWork: 'Dự án',
      langLabel: 'Đổi ngôn ngữ sang tiếng Anh',

      heroHi: 'Xin chào, tôi là',
      heroName: 'Đặng Thị Hồng Hoa.',
      heroTagline: 'Tôi là Lập trình viên game.',
      heroDesc:
        'Tôi là sinh viên năm 4 - Khoa Công nghệ thông tin.<br>Chuyên ngành Công nghệ phần mềm tại Trường Đại học <a href="https://uef.edu.vn" target="_blank" rel="noreferrer">UEF</a>.',
      heroCta: 'Xem game của tôi',

      aboutTitle: 'Về tôi',
      about1:
        'Tôi là sinh viên năm 4 - Khoa Công nghệ thông tin, chuyên ngành Công nghệ phần mềm tại Trường Đại học UEF. Tôi có 2 năm làm game di động và máy tính với Unity và Godot, thế mạnh của tôi là game 2D và đang mở rộng sang 3D.',
      about2:
        'Tôi đã tham gia các cuộc thi làm game như <strong>Global Game Jam</strong>, <strong>Korean Game Week</strong> và <strong>Cozy Jam</strong> - nơi tôi luyện cách chốt ý tưởng nhanh, dựng prototype và hoàn thiện một bản chơi được trong thời gian rất ngắn.',
      about3:
        'Ngoài game, tôi thành thạo C# và có kinh nghiệm với JavaScript qua các đồ án web ở trường (hiện đang làm với ASP.NET Core MVC). Đây là một số công nghệ tôi hay dùng:',
      skills: ['Unity 2D', 'Unity 3D', 'Godot', 'C#', 'JavaScript', 'ASP.NET Core MVC'],

      jobsTitle: 'Hành trình của tôi',
      jobsAria: 'Các mốc kinh nghiệm',

      projectsTitle: 'Một vài game tôi đã làm',
      featuredLabel: 'Dự án nổi bật',
      otherTitle: 'Các dự án khác',
      otherSub: 'Một số dự án game và web',
      linkGithub: 'Mã nguồn',
      linkExternal: 'Xem / chơi thử',
      shot: 'Ảnh',

      credit1: 'Thiết kế & xây dựng bởi Đặng Thị Hồng Hoa',
    },

    en: {
      skip: 'Skip to Content',
      navAbout: 'About',
      navJobs: 'Journey',
      navWork: 'Work',
      langLabel: 'Switch language to Vietnamese',

      heroHi: 'Hi, my name is',
      heroName: 'Đặng Thị Hồng Hoa',
      heroTagline: 'Game Developer',
      heroDesc:
        'I’m a fourth-year student in the Faculty of Information Technology at the University of Economics and Finance (UEF) specializing in Software Engineering.',
      heroCta: 'See my games',

      aboutTitle: 'About Me',
      about1:
        'I’m a fourth-year student in the Faculty of Information Technology at the University of Economics and Finance (UEF) specializing in Software Engineering. For the past two years I’ve been making mobile and PC games with Unity and Godot — Unity 2D is where I’m strongest, and lately I’ve been working on a few Unity 3D projects as well.',
      about2:
        'I’ve joined game competitions such as <strong>Global Game Jam</strong>, <strong>Korean Game Week</strong> and <strong>Cozy Jam</strong>, where I practice locking in an idea fast, building a prototype and shipping a playable version in a very short time.',
      about3:
        'Beyond games, I’m fluent in C# and have JavaScript experience from university web projects (currently working with ASP.NET Core MVC). Here are a few technologies I work with:',
      skills: ['Unity 2D', 'Unity 3D', 'Godot', 'C#', 'JavaScript', 'ASP.NET Core MVC'],

      jobsTitle: 'My Journey So Far',
      jobsAria: 'Experience tabs',

      projectsTitle: 'Some Games I’ve Built',
      featuredLabel: 'Featured Project',
      otherTitle: 'Other Noteworthy Projects',
      otherSub: 'A few more game and web projects',
      linkGithub: 'Source code',
      linkExternal: 'View / play',
      shot: 'Screenshot',

      credit1: 'Designed & built by Đặng Thị Hồng Hoa',
    },
  },

  /* ---------- Hành trình (tab bên trái / panel bên phải) ---------- */
  jobs: [
    {
      tab: { vi: 'UEF', en: 'UEF' },
      title: { vi: 'Sinh viên năm 4 Công nghệ phần mềm', en: '4th-year Software Engineering Student' },
      company: 'UEF',
      url: 'https://uef.edu.vn',
      range: { vi: 'Đang theo học', en: 'Currently studying' },
      bullets: {
        vi: [
          'Theo học ngành Công nghệ thông tin, chuyên ngành Công nghệ phần mềm.',
          'Làm các đồ án web ở trường bằng JavaScript và ASP.NET Core MVC, như là web bán vé trực tuyến và web đặt địa điểm tổ chức sự kiện.',
          'Song song với việc học, tôi làm game với Unity và Godot.',
        ],
        en: [
          'Studying Information Technology, majoring in Software Engineering.',
          'Built university web projects with JavaScript and ASP.NET Core MVC, such as an online ticketing website and an event venue booking website.',
          'Making games with Unity and Godot alongside my studies.',
        ],
      },
    },
    {
      tab: { vi: 'Game Jams', en: 'Game Jams' },
      title: { vi: 'Thí sinh', en: 'Participant' },
      company: 'Game Jams',
      url: 'https://globalgamejam.org',
      range: { vi: 'Các cuộc thi làm game', en: 'Game-making competitions' },
      bullets: {
        vi: [
          '<strong>Global Game Jam 2026</strong>: làm game <em>My Guardian</em> theo chủ đề “Mask”, với vai trò trưởng nhóm (nhóm 3 người).',
          '<strong>Global Game Jam 2025</strong>: làm game <em>BubbleGame</em> với vai trò thành viên (nhóm 4 người).',
          '<strong>Korean Game Week</strong> và <strong>Cozy Jam</strong>: làm game trong thời gian giới hạn.',
          'Luyện cách chốt ý tưởng nhanh, dựng prototype và hoàn thiện một bản chơi được.',
        ],
        en: [
          '<strong>Global Game Jam 2026</strong>: made <em>My Guardian</em> for the theme “Mask”, as team leader (team of 3).',
          '<strong>Global Game Jam 2025</strong>: made <em>BubbleGame</em> as a team member (team of 4).',
          '<strong>Korean Game Week</strong> and <strong>Cozy Jam</strong>: made games under tight time limits.',
          'Practiced locking in ideas fast, prototyping and finishing a playable build.',
        ],
      },
    },
    {
      tab: { vi: 'Unity & Godot', en: 'Unity & Godot' },
      title: { vi: 'Lập trình game', en: 'Game Developer' },
      company: 'Unity & Godot',
      url: 'https://unity.com',
      range: { vi: '2 năm kinh nghiệm', en: '2 years of experience' },
      bullets: {
        vi: [
          'Mạnh nhất ở Unity 2D: di chuyển nhân vật, spawner theo wave, hệ thống hội thoại NPC, máy trạng thái (FSM).',
          'Gần đây thực hiện thêm một số dự án Unity 3D.',
          'Làm game với Godot (ví dụ BubbleGame).',
          'Làm game chơi được trên cả điện thoại lẫn máy tính.',
        ],
        en: [
          'Strongest in Unity 2D: character movement, wave-based spawners, NPC dialogue systems, finite state machines.',
          'Recently working on several Unity 3D projects.',
          'Built games with Godot (e.g. BubbleGame).',
          'Making games that play on both mobile and PC.',
        ],
      },
    },
  ],

  /* ---------- Dự án nổi bật (có ảnh) ----------
     images: ảnh nằm trong thư mục images/. Nếu có > 1 ảnh sẽ tự chuyển ảnh (có chấm bấm bên dưới).
     [CẬP NHẬT] Tên game không có trong thông tin ban đầu là TÊN TẠM, hãy đổi nếu cần.
     [CẬP NHẬT] github / external: link thật (GitHub, itch.io...). Để '' nếu không có thì icon sẽ ẩn. */
  featured: [
    {
      title: { vi: 'Hồn Sứ Giao Môn', en: 'Hồn Sứ Giao Môn' },
      label: { vi: 'Mobile & PC', en: 'Mobile & PC' },
      desc: {
        vi: 'Game <strong>endless platformer</strong> thiết kế để chơi trên cả điện thoại lẫn máy tính. Người chơi di chuyển nhân vật lên xuống giữa các đường chạy, chém quái và ném bùa để sống sót.',
        en: 'An <strong>endless platformer</strong> designed to play on both mobile and PC. Move up and down between lanes, slash monsters and throw talismans to survive.',
      },
      role: { vi: 'Vai trò: Trưởng nhóm · Nhóm 3 người', en: 'Role: Team leader · Team of 3' },
      tech: ['Unity', 'C#', 'Mobile', 'PC'],
      images: ['game-hon-su-giao-mon-1.webp', 'game-hon-su-giao-mon-2.webp'],
      github: '',
      external: '',
    },
    {
      title: { vi: 'Trip to Jib', en: 'Trip to Jib' },
      label: { vi: 'RPG + Platformer + Mobile', en: 'RPG + Platformer + Mobile' },
      desc: {
        vi: 'Game <strong>RPG kết hợp platformer</strong> pixel art. Người chơi nhập vai chú chó và chú gấu, cùng vượt qua các ải thử thách để tìm đường về với chủ nhân của chúng.',
        en: 'A pixel-art <strong>RPG + platformer</strong>. Play as a dog and a bear and get through a series of challenges to find your way back to their owner.',
      },
      role: { vi: 'Vai trò: Trưởng nhóm · Nhóm 3 người', en: 'Role: Team leader · Team of 3' },
      tech: ['Unity', 'C#', 'Pixel Art', 'Mobile'],
      images: ['game-trip-to-jib-1.webp', 'game-trip-to-jib-2.webp'],
      github: '',
      external: '',
    },
    {
      title: { vi: 'My Guardian', en: 'My Guardian' },
      label: { vi: 'Global Game Jam 2026', en: 'Global Game Jam 2026' },
      desc: {
        vi: 'Game endless làm trong <strong>Global Game Jam 2026</strong> theo chủ đề “Mask”. Người chơi điều khiển một chiếc mặt nạ để đánh quái và chọn thẻ bài để nâng cấp sức mạnh.',
        en: 'An endless game made for <strong>Global Game Jam 2026</strong> with the theme “Mask”. You control a mask to fight enemies and pick cards to upgrade your power.',
      },
      role: { vi: 'Vai trò: Trưởng nhóm · Nhóm 3 người', en: 'Role: Team leader · Team of 3' },
      tech: ['Game Jam', 'Unity', 'C#'],
      images: ['game-my-guardian-1.webp', 'game-my-guardian-2.webp'],
      github: '',
      external: '',
    },
    {
      title: { vi: 'BubbleGame', en: 'BubbleGame' },
      label: { vi: 'Global Game Jam 2025', en: 'Global Game Jam 2025' },
      desc: {
        vi: 'Game endless làm trong <strong>Global Game Jam 2025</strong>: điều khiển một <strong>quả bong bóng</strong> bay giữa hai dãy chung cư để giao đồ đến từng căn hộ.',
        en: 'An endless game made for <strong>Global Game Jam 2025</strong>: steer a <strong>bubble</strong> between two apartment blocks to deliver goods to every flat.',
      },
      role: { vi: 'Vai trò: Thành viên · Nhóm 4 người', en: 'Role: Team member · Team of 4' },
      tech: ['Godot', 'Game Jam'],
      images: ['game-bubble-delivery.webp'],
      github: '',
      external: '',
    },
    {
      title: { vi: 'Road Collector', en: 'Road Collector' },
      label: { vi: 'Game nhặt & giao vật phẩm', en: 'Pickup & delivery game' },
      desc: {
        vi: 'Game <strong>nhặt vật phẩm, giao vật phẩm</strong> và ăn các item rải rác trên đường. Người chơi lái xe, nhặt hàng và đưa đến đúng điểm nhận.',
        en: 'A <strong>pick-up and delivery</strong> game: drive along the road, grab items, collect the power-ups scattered around and drop goods at the right spot.',
      },
      tech: ['Unity', 'C#'],
      images: ['game-road-collector.webp'],
      github: '',
      external: '',
    },
    {
      title: { vi: 'Snowboard Flip', en: 'Snowboard Flip' },
      label: { vi: 'Game trượt tuyết', en: 'Snowboarding game' },
      desc: {
        vi: 'Game <strong>trượt tuyết</strong>: mỗi cú lộn vòng thành công sẽ được cộng điểm, nhưng nếu cắm đầu xuống đất thì người chơi phải chơi lại từ đầu.',
        en: 'A <strong>snowboarding</strong> game: every successful flip scores points, but land on your head and you start over from the beginning.',
      },
      tech: ['Unity', 'C#'],
      images: ['game-snowboard.webp'],
      github: '',
      external: '',
    },
  ],

  /* ---------- Dự án khác (thẻ nhỏ, không ảnh) ---------- */
  other: [
    {
      title: { vi: 'COZY-GAME', en: 'COZY-GAME' },
      desc: {
        vi: 'Game 2D / 2.5D xây dựng theo hướng module hóa: hội thoại NPC dùng ScriptableObject (thêm NPC không cần viết code mới) và minigame câu cá dùng máy trạng thái với dây LineRenderer đổi màu theo độ căng.',
        en: 'A 2D / 2.5D game built from modular systems: ScriptableObject-based NPC dialogue (new NPCs need no new code) and a fishing minigame driven by a state machine with a LineRenderer rope that changes colour with tension.',
      },
      tech: ['Unity', 'C#', 'ScriptableObject', 'FSM'],
      github: '',
      external: '',
    },
    {
      title: { vi: 'Event Ticketing & Community Platform', en: 'Event Ticketing & Community Platform' },
      desc: {
        vi: 'Đồ án nhóm 3 người cho môn phát triển web nâng cao: nền tảng bán vé và cộng đồng sự kiện. Tôi phụ trách module My Events, check-in và báo cáo.',
        en: 'A team-of-3 project for an advanced web development course: an event ticketing and community platform. I own the My Events, check-in and reports module.',
      },
      tech: ['ASP.NET Core MVC', 'C#'],
      github: '',
      external: '',
    },
    {
      title: { vi: 'Event-and-Venue-Booking-Management-System', en: 'Event-and-Venue-Booking-Management-System' },
      desc: {
        vi: 'Đồ án nhóm 4 người cho môn phát triển web nâng cao: nền tảng trực tuyến đăng kí địa điểm tổ chức sự kiện. Tôi phụ trách làm trang web cho admin.',
        en: 'A team-of-4 project for an advanced web development course: an online platform for booking event venues. I built the admin website.',
      },
      tech: ['ASP.NET Core MVC', 'C#', 'JavaScript', 'HTML'],
      github: '',
      external: '',
    },
  ],
};
