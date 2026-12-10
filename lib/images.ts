/**
 * Фотографии сайта (все — новые, с Unsplash, лицензия Unsplash; источники — public/images/CREDITS.md).
 * Размеры нужны next/image, чтобы не было сдвигов вёрстки.
 */
export type Photo = { src: string; w: number; h: number };

const p = (src: string, w: number, h: number): Photo => ({ src: `/images/${src}.webp`, w, h });

export const photos = {
  hero: p("hero/playroom", 1400, 933),
  aboutClassroom: p("about/classroom", 1200, 800),
  aboutPlay: p("about/play-zone", 900, 900),
  foodTray: p("food/tray", 1000, 750),
  food: {
    breakfast: p("food/breakfast", 800, 800),
    brunch: p("food/brunch", 800, 800),
    lunch: p("food/lunch", 800, 800),
    snack: p("food/snack", 800, 800),
    dinner: p("food/dinner", 800, 800),
  },
  clubs: {
    english: p("clubs/english", 800, 640),
    dance: p("clubs/dance", 800, 640),
    robotics: p("clubs/robotics", 800, 640),
    chess: p("clubs/chess", 800, 640),
    music: p("clubs/music", 800, 640),
    speech: p("clubs/speech", 800, 640),
    art: p("clubs/art", 800, 640),
    school: p("clubs/school", 800, 640),
  },
  gallery: [
    p("gallery/01-group-room", 1400, 933),
    p("gallery/02-playground", 1400, 933),
    p("gallery/03-montessori-shelf", 1400, 933),
    p("gallery/04-drawings", 1400, 933),
    p("gallery/05-soft-zone", 1400, 933),
    p("gallery/06-blocks", 1400, 1050),
    p("gallery/07-classroom", 1400, 1400),
    p("gallery/08-paints", 1400, 1050),
    p("gallery/09-slides", 1400, 927),
    p("gallery/10-books", 1400, 933),
    p("gallery/11-ball-pit", 1400, 933),
    p("gallery/12-wooden-toys", 1400, 933),
    p("gallery/13-learning-corner", 1400, 1050),
    p("gallery/14-rocket-blocks", 1280, 1600),
  ],
  news: {
    creativity: p("news/creativity", 900, 643),
    autumn: p("news/autumn", 900, 643),
    sport: p("news/sport", 900, 643),
    robotics: p("news/robotics", 900, 643),
  },
} as const;

export type ClubId = keyof typeof photos.clubs;
export type MealId = keyof typeof photos.food;
