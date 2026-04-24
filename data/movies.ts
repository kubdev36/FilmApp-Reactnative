export type Movie = {
  id: string;
  title: string;
  image: string;
  backdrop: string;
  year: string;
  rating: string;
  duration: string;
  match: string;
  rank?: string;
  labels: string[];
  genres: string[];
  overview: string;
  cast: string;
  creator: string;
  progress: number;
  episodes: Episode[];
};

export type MovieSection = {
  title: string;
  data: Movie[];
};

export type Episode = {
  id: string;
  title: string;
  runtime: string;
  image: string;
  overview: string;
};

function makeEpisodes(movieId: string, backdrop: string, theme: string): Episode[] {
  return Array.from({ length: 6 }, (_, index) => ({
    id: `${movieId}-e${index + 1}`,
    title: `${index + 1}. ${theme} ${index + 1}`,
    runtime: `${42 + index}m`,
    image: backdrop,
    overview:
      index === 0
        ? 'Cau chuyen bat dau voi mot bien co bat ngo, keo cac nhan vat vao mot bi mat lon hon ho tuong.'
        : 'Cang di sau vao vu viec, nhung lien minh moi xuat hien va nguy co that bai ngay cang gan.',
  }));
}

export const movies: Movie[] = [
  {
    id: 'stranger-things',
    title: 'Stranger Things',
    image: 'https://image.tmdb.org/t/p/w500/49WJfeN0moxb9IPfGn8AIqMGskD.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/56v2KjBlU4XaOv9rVYEQypROD7P.jpg',
    year: '2025',
    rating: '16+',
    duration: '4 mua',
    match: '98% phu hop',
    rank: 'Top 1',
    labels: ['Netflix Series', 'HD', '5.1'],
    genres: ['Kinh di', 'Bi an', 'Drama', 'Sieu nhien'],
    overview:
      'Mot nhom ban tre tai Hawkins phai doi mat voi the luc den tu chieu khong gian khac, noi moi bi mat deu keo theo mot moi nguy moi.',
    cast: 'Millie Bobby Brown, Finn Wolfhard, David Harbour',
    creator: 'The Duffer Brothers',
    progress: 0.68,
    episodes: makeEpisodes('stranger-things', 'https://image.tmdb.org/t/p/w1280/56v2KjBlU4XaOv9rVYEQypROD7P.jpg', 'The Vanishing'),
  },
  {
    id: 'wednesday',
    title: 'Wednesday',
    image: 'https://image.tmdb.org/t/p/w500/9PFonBhy4cQy7Jz20NpMygczOkv.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/iHSwvRVsRyxpX7FE7GbviaDvgGZ.jpg',
    year: '2024',
    rating: '13+',
    duration: '1 mua',
    match: '96% phu hop',
    rank: 'Top 2',
    labels: ['Netflix Series', 'HD'],
    genres: ['Bi an', 'Hai den', 'Hoc duong'],
    overview:
      'Wednesday Addams dieu tra hang loat vu an ky la tai Nevermore trong khi hoc cach kiem soat nang luc ngoai cam cua minh.',
    cast: 'Jenna Ortega, Gwendoline Christie, Catherine Zeta-Jones',
    creator: 'Alfred Gough, Miles Millar',
    progress: 0.24,
    episodes: makeEpisodes('wednesday', 'https://image.tmdb.org/t/p/w1280/iHSwvRVsRyxpX7FE7GbviaDvgGZ.jpg', 'Nevermore'),
  },
  {
    id: 'the-witcher',
    title: 'The Witcher',
    image: 'https://image.tmdb.org/t/p/w500/cZ0d3rtvXPVvuiX22sP79K3Hmjz.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/foGkPxpw9h8zln81j63mix5B7m8.jpg',
    year: '2024',
    rating: '18+',
    duration: '3 mua',
    match: '94% phu hop',
    labels: ['Netflix Series', 'UHD', '5.1'],
    genres: ['Gia tuong', 'Hanh dong', 'Phieu luu'],
    overview:
      'Geralt xu Rivia, mot tho san quai vat don doc, bi cuon vao dinh menh cua cong chua Ciri giua luc luc dia luc chien.',
    cast: 'Henry Cavill, Anya Chalotra, Freya Allan',
    creator: 'Lauren Schmidt Hissrich',
    progress: 0.42,
    episodes: makeEpisodes('the-witcher', 'https://image.tmdb.org/t/p/w1280/foGkPxpw9h8zln81j63mix5B7m8.jpg', 'Destiny'),
  },
  {
    id: 'arcane',
    title: 'Arcane',
    image: 'https://image.tmdb.org/t/p/w500/fqldf2t8ztc9aiwn3k6mlX3tvRT.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/rXvJtnWp1KVmVU6uKdVMVD19h3a.jpg',
    year: '2024',
    rating: '16+',
    duration: '2 mua',
    match: '99% phu hop',
    rank: 'Top 5',
    labels: ['Netflix Series', 'HD', 'Anime'],
    genres: ['Hoat hinh', 'Hanh dong', 'Vien tuong'],
    overview:
      'Hai chi em o hai phia cua thanh pho Piltover va Zaun bi chia cat boi cong nghe, quyen luc va nhung lua chon khong the dao nguoc.',
    cast: 'Hailee Steinfeld, Ella Purnell, Kevin Alejandro',
    creator: 'Christian Linke, Alex Yee',
    progress: 0.79,
    episodes: makeEpisodes('arcane', 'https://image.tmdb.org/t/p/w1280/rXvJtnWp1KVmVU6uKdVMVD19h3a.jpg', 'Piltover'),
  },
  {
    id: 'dark',
    title: 'Dark',
    image: 'https://image.tmdb.org/t/p/w500/apbrbWs8M9lyOpJYU5WXrpFbk1Z.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/3lBDg3i6nn5R2NKFCJ6oKyUo2j5.jpg',
    year: '2020',
    rating: '16+',
    duration: '3 mua',
    match: '97% phu hop',
    labels: ['Netflix Series', 'HD'],
    genres: ['Bi an', 'Vien tuong', 'Tam ly'],
    overview:
      'Bon gia dinh tai mot thi tran Duc bi keo vao vong lap thoi gian, noi qua khu va tuong lai dang thao tung hien tai.',
    cast: 'Louis Hofmann, Lisa Vicari, Maja Schone',
    creator: 'Baran bo Odar, Jantje Friese',
    progress: 0.53,
    episodes: makeEpisodes('dark', 'https://image.tmdb.org/t/p/w1280/3lBDg3i6nn5R2NKFCJ6oKyUo2j5.jpg', 'Time Knot'),
  },
  {
    id: 'the-crown',
    title: 'The Crown',
    image: 'https://image.tmdb.org/t/p/w500/1M876KPjulVwppEpldhdc8V4o68.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/eTA2Fn61XRLVYRh2tA8KNt0hJde.jpg',
    year: '2023',
    rating: '16+',
    duration: '6 mua',
    match: '92% phu hop',
    labels: ['Netflix Series', 'HD'],
    genres: ['Chinh kich', 'Lich su', 'Hoang gia'],
    overview:
      'Cau chuyen ve trieu dai Elizabeth II, nhung ap luc cua ngai vang va cai gia rieng tu cua mot bieu tuong quoc gia.',
    cast: 'Imelda Staunton, Jonathan Pryce, Elizabeth Debicki',
    creator: 'Peter Morgan',
    progress: 0.31,
    episodes: makeEpisodes('the-crown', 'https://image.tmdb.org/t/p/w1280/eTA2Fn61XRLVYRh2tA8KNt0hJde.jpg', 'Crown'),
  },
  {
    id: 'money-heist',
    title: 'Money Heist',
    image: 'https://image.tmdb.org/t/p/w500/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/gFZriCkpJYsApPZEF3jhxL4yLzG.jpg',
    year: '2021',
    rating: '18+',
    duration: '5 phan',
    match: '95% phu hop',
    labels: ['Netflix Series', 'HD'],
    genres: ['Toi pham', 'Gay can', 'Hanh dong'],
    overview:
      'Mot thien tai toi pham tap hop nhom cuop co biet danh thanh pho de thuc hien vu cuop tien tao nhat lich su Tay Ban Nha.',
    cast: 'Ursula Corbero, Alvaro Morte, Itziar Ituno',
    creator: 'Alex Pina',
    progress: 0.88,
    episodes: makeEpisodes('money-heist', 'https://image.tmdb.org/t/p/w1280/gFZriCkpJYsApPZEF3jhxL4yLzG.jpg', 'The Plan'),
  },
  {
    id: 'squid-game',
    title: 'Squid Game',
    image: 'https://image.tmdb.org/t/p/w500/dDlEmu3EZ0Pgg93K2SVNLCjCSvE.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/oaGvjB0DvdhXhOAuADfHb261ZHa.jpg',
    year: '2025',
    rating: '18+',
    duration: '2 mua',
    match: '98% phu hop',
    rank: 'Top 3',
    labels: ['Netflix Series', 'HD'],
    genres: ['Sinh ton', 'Tam ly', 'Gay can'],
    overview:
      'Hang tram nguoi khon kho tham gia tro choi tre em voi giai thuong khong lo, nhung that bai dong nghia voi cai chet.',
    cast: 'Lee Jung-jae, Lee Byung-hun, Wi Ha-jun',
    creator: 'Hwang Dong-hyuk',
    progress: 0.17,
    episodes: makeEpisodes('squid-game', 'https://image.tmdb.org/t/p/w1280/oaGvjB0DvdhXhOAuADfHb261ZHa.jpg', 'Round'),
  },
  {
    id: 'lucifer',
    title: 'Lucifer',
    image: 'https://image.tmdb.org/t/p/w500/ekZobS8isE6mA53RAiGDG93hBxL.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/ta5oblpMlEcIPIS2YGcq9XEkWK2.jpg',
    year: '2021',
    rating: '16+',
    duration: '6 mua',
    match: '91% phu hop',
    labels: ['HD'],
    genres: ['Toi pham', 'Gia tuong', 'Hai'],
    overview:
      'Chua te dia nguc nghi viec, mo hop dem o Los Angeles va bat dau hop tac voi canh sat de pha an.',
    cast: 'Tom Ellis, Lauren German, Kevin Alejandro',
    creator: 'Tom Kapinos',
    progress: 0.61,
    episodes: makeEpisodes('lucifer', 'https://image.tmdb.org/t/p/w1280/ta5oblpMlEcIPIS2YGcq9XEkWK2.jpg', 'Case'),
  },
  {
    id: 'breaking-bad',
    title: 'Breaking Bad',
    image: 'https://image.tmdb.org/t/p/w500/3xnWaLQjelJDDF7LT1WBo6f4BRe.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/tsRy63Mu5cu8etL1X7ZLyf7UP1M.jpg',
    year: '2013',
    rating: '18+',
    duration: '5 mua',
    match: '99% phu hop',
    labels: ['HD'],
    genres: ['Toi pham', 'Chinh kich', 'Gay can'],
    overview:
      'Mot giao vien hoa hoc mac benh nan y chuyen sang san xuat ma tuy da de dam bao tuong lai gia dinh.',
    cast: 'Bryan Cranston, Aaron Paul, Anna Gunn',
    creator: 'Vince Gilligan',
    progress: 0.73,
    episodes: makeEpisodes('breaking-bad', 'https://image.tmdb.org/t/p/w1280/tsRy63Mu5cu8etL1X7ZLyf7UP1M.jpg', 'Cook'),
  },
  {
    id: 'ozark',
    title: 'Ozark',
    image: 'https://image.tmdb.org/t/p/w500/m73bD8VjibSKuTWg597GQVyVhSb.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/5sK3Xq3QOAkTqWmHgNTnyR96Dxj.jpg',
    year: '2022',
    rating: '18+',
    duration: '4 mua',
    match: '93% phu hop',
    labels: ['Netflix Series', 'HD'],
    genres: ['Toi pham', 'Chinh kich', 'Gay can'],
    overview:
      'Mot chuyen gia tai chinh dua gia dinh den Ozarks de rua tien cho bang dang, va moi quyet dinh deu co the phai tra gia.',
    cast: 'Jason Bateman, Laura Linney, Julia Garner',
    creator: 'Bill Dubuque, Mark Williams',
    progress: 0.36,
    episodes: makeEpisodes('ozark', 'https://image.tmdb.org/t/p/w1280/5sK3Xq3QOAkTqWmHgNTnyR96Dxj.jpg', 'Debt'),
  },
  {
    id: 'queens-gambit',
    title: "The Queen's Gambit",
    image: 'https://image.tmdb.org/t/p/w500/zU0htwkhNvBQdVSIKB9s6hgVeFK.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/34OGjFEbHj0E3lE2w0iTUVq0CBz.jpg',
    year: '2020',
    rating: '16+',
    duration: 'Gioi han',
    match: '97% phu hop',
    labels: ['Netflix Series', 'HD'],
    genres: ['Chinh kich', 'The thao tri tue', 'Tam ly'],
    overview:
      'Thien tai co vua Beth Harmon vuot qua nghien ngap, co don va dinh kien de chinh phuc dau truong the gioi.',
    cast: 'Anya Taylor-Joy, Bill Camp, Marielle Heller',
    creator: 'Scott Frank, Allan Scott',
    progress: 0.44,
    episodes: makeEpisodes('queens-gambit', 'https://image.tmdb.org/t/p/w1280/34OGjFEbHj0E3lE2w0iTUVq0CBz.jpg', 'Opening'),
  },
  {
    id: 'black-mirror',
    title: 'Black Mirror',
    image: 'https://image.tmdb.org/t/p/w500/7PRddO7z7mcPi21nZTCMGShAyy1.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/5UaYsGZOFhjFDwQh6GuLjjA1WlF.jpg',
    year: '2025',
    rating: '18+',
    duration: '7 mua',
    match: '95% phu hop',
    labels: ['Netflix Series', 'HD'],
    genres: ['Vien tuong', 'Tam ly', 'Doc lap'],
    overview:
      'Tuyen tap nhung cau chuyen doc lap ve mat toi cua cong nghe, danh tinh va nhung ham muon kho noi cua con nguoi.',
    cast: 'Bryce Dallas Howard, Hayley Atwell, Jesse Plemons',
    creator: 'Charlie Brooker',
    progress: 0.2,
    episodes: makeEpisodes('black-mirror', 'https://image.tmdb.org/t/p/w1280/5UaYsGZOFhjFDwQh6GuLjjA1WlF.jpg', 'Signal'),
  },
  {
    id: 'one-piece',
    title: 'One Piece',
    image: 'https://image.tmdb.org/t/p/w500/rVX05xRKS5JhEYQFObCi4lAnZT4.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/2rmK7mnchw9Xr3XdiTFSxTTLXqv.jpg',
    year: '2024',
    rating: '13+',
    duration: '1 mua',
    match: '94% phu hop',
    rank: 'Top 4',
    labels: ['Netflix Series', 'HD'],
    genres: ['Phieu luu', 'Hai', 'Gia tuong'],
    overview:
      'Monkey D. Luffy cung bang Mu Rom ra khoi tim kho bau huyen thoai va theo duoi giac mo tro thanh Vua Hai Tac.',
    cast: 'Inaki Godoy, Emily Rudd, Mackenyu',
    creator: 'Matt Owens, Steven Maeda',
    progress: 0.58,
    episodes: makeEpisodes('one-piece', 'https://image.tmdb.org/t/p/w1280/2rmK7mnchw9Xr3XdiTFSxTTLXqv.jpg', 'Grand Line'),
  },
  {
    id: 'the-night-agent',
    title: 'The Night Agent',
    image: 'https://image.tmdb.org/t/p/w500/4c5yUNcaff4W4aPrkXE6zr7papX.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/j5H3dVtW7UFo4zC3vhs6Y9jBNiH.jpg',
    year: '2025',
    rating: '16+',
    duration: '2 mua',
    match: '90% phu hop',
    labels: ['Netflix Series', 'HD'],
    genres: ['Gian diep', 'Hanh dong', 'Gay can'],
    overview:
      'Mot nhan vien FBI cap thap nghe dien thoai khan cap luc nua dem va bi cuon vao am muu chinh tri quy mo lon.',
    cast: 'Gabriel Basso, Luciane Buchanan, Hong Chau',
    creator: 'Shawn Ryan',
    progress: 0.28,
    episodes: makeEpisodes('the-night-agent', 'https://image.tmdb.org/t/p/w1280/j5H3dVtW7UFo4zC3vhs6Y9jBNiH.jpg', 'Night Call'),
  },
  {
    id: 'avatar',
    title: 'Avatar: The Last Airbender',
    image: 'https://image.tmdb.org/t/p/w500/lL6tM1R3iCmU4BbFPBiVPvA1D8g.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/e3gVl1gnxEFKLTFXEzz3Z4uNfok.jpg',
    year: '2024',
    rating: '13+',
    duration: '1 mua',
    match: '91% phu hop',
    labels: ['Netflix Series', 'HD'],
    genres: ['Gia tuong', 'Phieu luu', 'Gia dinh'],
    overview:
      'Aang, Avatar cuoi cung, phai hoc cach dieu khien bon nguyen to de ngan Hoa Quoc thong tri the gioi.',
    cast: 'Gordon Cormier, Kiawentiio, Ian Ousley',
    creator: 'Albert Kim',
    progress: 0.12,
    episodes: makeEpisodes('avatar', 'https://image.tmdb.org/t/p/w1280/e3gVl1gnxEFKLTFXEzz3Z4uNfok.jpg', 'Element'),
  },
];

export const heroMovie = movies[0];

export const movieSections: MovieSection[] = [
  {
    title: 'Dang thinh hanh',
    data: movies.slice(1, 5),
  },
  {
    title: 'Phim bo goc Netflix',
    data: movies.slice(5, 9),
  },
  {
    title: 'Goi y cho ban',
    data: movies.slice(9, 13),
  },
  {
    title: 'Phieu luu va gay can',
    data: [movies[13], movies[14], movies[15], movies[2]],
  },
];

export const upcomingMovies = [movies[15], movies[13], movies[14], movies[7]];
export const continueWatchingMovies = movies.filter((movie) => movie.progress > 0.25).slice(0, 8);
export const topTenMovies = movies.filter((movie) => movie.rank);
export const genreNames = Array.from(new Set(movies.flatMap((movie) => movie.genres))).sort();

export function getMovieById(id: string | string[] | undefined) {
  const movieId = Array.isArray(id) ? id[0] : id;
  return movies.find((movie) => movie.id === movieId) ?? heroMovie;
}

export function searchMovies(query: string) {
  const normalized = query.trim().toLowerCase();

  if (!normalized) {
    return movies;
  }

  return movies.filter((movie) => {
    const searchTarget = [movie.title, movie.overview, movie.cast, ...movie.genres, ...movie.labels].join(' ').toLowerCase();
    return searchTarget.includes(normalized);
  });
}

export function getNextEpisode(movie: Movie, episodeIndex: number) {
  return movie.episodes[Math.min(episodeIndex + 1, movie.episodes.length - 1)];
}
