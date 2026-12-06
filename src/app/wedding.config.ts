/** Edit this file to change the names, date, events, photos and venue. */
export interface WeddingEvent {
  name: string; date: string; time: string; venue: string; dressCode: string;
  icon: 'marigold' | 'mandala' | 'fire' | 'rings';
  from: string; to: string; dot: string;
}

export const WEDDING = {
  /** Background music: a file in /public. Replace it with your own track if you like. */
  music: 'music.mp3',
  initials: ['S', 'A'],
  bride: 'Sushmitha',
  groom: 'Anil',
  families: 'the Bride & Groom families',
  /** Wedding day, YYYY-MM-DD. The countdown runs to midnight India time. */
  date: '2027-03-14',
  time: 'Time to be announced',
  venue: { name: 'Gate 9, Palace Grounds', address: 'Bengaluru, Karnataka', mapQuery: 'Palace Grounds Bangalore' },
  events: [
    { name: 'Haldi', date: 'Date to be announced', time: 'Time to be announced', venue: 'Venue, City', dressCode: 'Wear yellow', icon: 'marigold', from: '#fff1ad', to: '#ecbc38', dot: '#e9b824' },
    { name: 'Mehendi', date: 'Date to be announced', time: 'Time to be announced', venue: 'Venue, City', dressCode: 'Wear green', icon: 'mandala', from: '#dcefd0', to: '#8fbd7c', dot: '#4f8a45' },
    { name: 'Wedding', date: 'Sunday, 14 March 2027', time: 'Time to be announced', venue: 'Palace Grounds, Bengaluru', dressCode: 'Traditional wear', icon: 'fire', from: '#ecb3c0', to: '#b0596f', dot: '#b0596f' },
    { name: 'Reception', date: 'Date to be announced', time: 'Time to be announced', venue: 'Venue, City', dressCode: 'Festive formals', icon: 'rings', from: '#7d6aa0', to: '#2d2147', dot: '#4d3c75' },
  ] as WeddingEvent[],
  /** To add a photo, put the file in /public or /src/assets and set photo: 'assets/file-name.jpg'. */
  story: [
    { photo: 'assets/image-3.jpeg', caption: 'Where our story began' },
    { photo: 'assets/image-6.jpeg', caption: 'Anil' },
    { photo: 'assets/image-1.jpeg', caption: 'Sushmitha' },
    { photo: 'assets/image-2.jpeg', caption: 'Two hearts, one promise' },
    { photo: 'assets/image-4.jpeg', caption: 'Our rings, our forever' },
    { photo: 'assets/image-5.jpeg', caption: 'And so, our forever begins' }
  ],
};

const day = new Date(`${WEDDING.date}T12:00:00+05:30`);
export const DATE_TEXT = WEDDING.date.split('-').reverse().join(' • ');
export const WEEKDAY = day.toLocaleDateString('en-IN', { weekday: 'long', timeZone: 'Asia/Kolkata' }).toUpperCase();
