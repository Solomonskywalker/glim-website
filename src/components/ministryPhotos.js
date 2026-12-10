import prayer from '../../photos/IMG-20261011-WA0014.jpg';
import worship from '../../photos/IMG-20261011-WA0016.jpg';
import word from '../../photos/IMG-20261011-WA0018.jpg';
import choir from '../../photos/IMG-20261011-WA0028.jpg';
import singer from '../../photos/IMG-20261011-WA0031.jpg';
import fellowship from '../../photos/IMG-20261030-WA0007.jpg';
import family from '../../photos/IMG-20261030-WA0008.jpg';
import women from '../../photos/IMG-20261030-WA0005.jpg';
import anniversary from '../../photos/IMG-20261011-WA0015.jpg';
import cake from '../../photos/IMG-20261011-WA0013.jpg';
import minister from '../../photos/IMG-20261011-WA0026.jpg';
import gathering from '../../photos/IMG-20261011-WA0027.jpg';
import service from '../../photos/IMG-20261011-WA0023.jpg';
import praise from '../../photos/IMG-20261011-WA0032.jpg';
import media from '../../photos/IMG-20261011-WA0035.jpg';
import intercessor from '../../photos/intersesor.jpg';
import intercessors from '../../photos/intersesors.jpg';

export const photos = {
  prayer: { src: prayer, caption: 'A heart of prayer', alt: 'A member of the congregation praying with hands clasped' },
  worship: { src: worship, caption: 'Worshipping together', alt: 'Members of the GLIM congregation in worship' },
  word: { src: word, caption: 'Growing in the Word', alt: 'Congregation members following the teaching with notebooks and Bibles' },
  choir: { src: choir, caption: 'Voices lifted in praise', alt: 'GLIM singers worshipping together at their microphones' },
  singer: { src: singer, caption: 'A song of worship', alt: 'A GLIM singer leading worship in green' },
  fellowship: { src: fellowship, caption: 'A family in faith', alt: 'GLIM community members gathered outdoors in pink' },
  family: { src: family, caption: 'Together in fellowship', alt: 'Members of the ministry standing together outdoors' },
  women: { src: women, caption: 'Growing together', alt: 'Women of the GLIM community gathered in green and floral dresses' },
  anniversary: { src: anniversary, caption: 'Celebrating our journey', alt: 'The GLIM family gathered around the second anniversary cake' },
  cake: { src: cake, caption: 'Two years of grace', alt: 'The ministry second anniversary cake decorated with a Bible and GLIM ribbon' },
  minister: { src: minister, caption: 'Seeking God in prayer', alt: 'A GLIM minister kneeling in prayer with a Bible and microphone' },
  gathering: { src: gathering, caption: 'Gathered in His presence', alt: 'Members of the congregation worshipping during a service' },
  service: { src: service, caption: 'Sunday at GLIM', alt: 'Congregation members taking part in a Sunday service' },
  praise: { src: praise, caption: 'Prayer, praise & fellowship', alt: 'A GLIM singer holding a microphone during worship' },
  media: { src: media, caption: 'Connecting through GLIM.TV', alt: 'Two members of the GLIM media team holding GLIM.TV microphones outdoors' },
  intercessor: { src: intercessor, caption: 'Intercessors at work', alt: 'Two GLIM intercessors studying and writing together' },
  intercessors: { src: intercessors, caption: 'The intercessors', alt: 'The GLIM intercessors gathered together in white' },
};

export const pageMedia = {
  '/about': { hero: 'family', title: 'A glimpse of life at GLIM.', intro: 'Real moments of faith, friendship, and fellowship from our ministry family.', gallery: ['fellowship', 'anniversary', 'women', 'choir', 'word', 'worship'], feature: ['family', 'Grace that brings us together.', 'A church family growing in faith and sharing the love of Jesus Christ.', '/visit', 'Meet us this Sunday'] },
  '/visit': { hero: 'choir', title: 'Picture yourself here.', intro: 'Get to know the faces, worship, and fellowship of our Sunday gatherings.', gallery: ['choir', 'service', 'family', 'word'], feature: ['worship', 'Come as you are. Find a family.', 'Prayer, worship, the Word, and a warm welcome await you at GLIM City Cameroon.', '/contact', 'Talk to our team'] },
  '/sermons': { hero: 'minister', title: 'Moments from our services.', intro: 'Prayer, praise, and the Word — captured by GLIM.TV.', gallery: ['minister', 'choir', 'prayer', 'word', 'praise', 'media'], feature: ['media', 'GLIM.TV. Stay close to the Word.', 'Connect with our ministry online and watch Sunday services wherever you are.', 'https://www.youtube.com/@GLIMTV-bz7dz', 'Explore GLIM.TV'] },
  '/events': { hero: 'anniversary', title: 'Gatherings worth remembering.', intro: 'Looking back on moments of celebration, worship, and fellowship at GLIM.', gallery: ['anniversary', 'cake', 'choir', 'fellowship', 'singer', 'gathering'], feature: ['choir', 'One family. Many reasons to gather.', 'Join us every Sunday at 9:00 AM for prayer, worship, and the teaching of God’s Word.', '/visit', 'Join our next Sunday service'] },
  '/get-involved': { hero: 'fellowship', title: 'Many gifts. One church family.', intro: 'Get a glimpse of the people who make our ministry a place to belong.', gallery: ['family', 'media', 'choir', 'women', 'singer', 'prayer'], feature: ['fellowship', 'Your place. Your gifts. Our family.', 'There is a place for you to serve, connect, and grow at Grace Love International Ministries.', '/contact', 'Find your next step'] },
  '/give': { hero: 'word', title: 'The ministry we build together.', intro: 'Your partnership supports a community centred on prayer, the Word, and the love of Jesus.', gallery: ['word', 'women', 'worship', 'media'], feature: ['gathering', 'Together, sharing the love of Jesus.', 'Partner with the work of prayer, teaching, and reaching more people through the ministry.', '/contact', 'Connect with the ministry'] },
  '/contact': { hero: 'family', title: 'A community ready to welcome you.', intro: 'Meet some of the faces of Grace Love International Ministries.', gallery: ['family', 'women', 'fellowship', 'media'], feature: [['intercessor', 'intercessors'], 'Intercessors', '', 'https://wa.me/237670025147', 'Send a prayer request'] },
};
