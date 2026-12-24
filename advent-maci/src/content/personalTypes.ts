export type PersonalMedia = {
  id: string;
  type: 'photo' | 'video' | 'audio';
  src: string;
  title: string;
  alt?: string;
  caption?: string;
  rotation?: 90 | 180 | 270;
  poster?: string;
  captions?: string;
  transcript?: string;
  approvedForPublication: boolean;
};
export type PersonalSong = {
  id: string;
  title: string;
  artist: string;
  url: string;
  dedication?: string;
};
export type PersonalLetter = {
  text?: string;
  src?: string;
  approvedForPublication: boolean;
};
export type PersonalDay = {
  title: string | null;
  showOriginalExperience: boolean;
  galleryTitle?: string;
  messages: string[];
  media: PersonalMedia[];
  songs: PersonalSong[];
  letter: PersonalLetter | null;
};
export type PersonalConfig = {
  schemaVersion: 1;
  days: Record<string, PersonalDay>;
};
