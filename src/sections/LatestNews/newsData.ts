import serviceSoftware from '../../assets/service-software.png';
import protocolCover from '../../assets/news/industry-protocol-cover-edited.png';
import protocol01 from '../../assets/news/industry-protocol-01-edited.png';
import protocol02 from '../../assets/news/industry-protocol-02-edited.png';
import protocol04 from '../../assets/news/industry-protocol-04-edited.png';
import protocol05 from '../../assets/news/industry-protocol-05-edited.png';
import eipicoPharma from '../../assets/news/eipico-pharma-4-0.png';
import alraedMou from '../../assets/news/alraed-mou.png';
import partnerSigning from '../../assets/news/partner-signing.png';

export type NewsStory = {
  id: string;
  category: string;
  date: string;
  dateTime?: string;
  title: string;
  description: string;
  image: string;
  images?: string[];
  alt: string;
  location: string;
  partners: string;
  body: string;
  highlights: string[];
};

export const stories: NewsStory[] = [
  {
    id: 'industry-development-protocol', category: 'PROTOCOL SIGNING', date: 'RECENT EVENT',
    title: 'E SQUARE signs an industrial development protocol',
    description: 'A formal protocol signing bringing industry leaders, local suppliers, and connected technology together in one room.',
    image: protocolCover, images: [protocolCover, protocol01, protocol02, protocol05, protocol04],
    alt: 'EL2 Labs representatives signing an industrial development protocol', location: 'Egypt', partners: 'Ministry of Industry · Hassan Allam',
    body: 'E SQUARE joined industry leaders and public-sector stakeholders for the signing of an industrial development protocol focused on strengthening local supplier collaboration and accelerating connected industrial capabilities.',
    highlights: ['Protocol signing with industry stakeholders', 'Local supplier and industrial development focus', 'Connected technology showcase by E SQUARE'],
  },
  {
    id: 'eipico-pharma-4-0', category: 'PROJECT MILESTONE', date: 'FEATURED STORY',
    title: 'Pharma 4.0 led by EIPICO and E SQUARE',
    description: 'A major digital transformation milestone applying Industry 4.0 technologies to pharmaceutical production and automation.',
    image: eipicoPharma, images: [eipicoPharma], alt: 'EIPICO and E SQUARE Pharma 4.0 project event', location: 'Egypt', partners: 'EIPICO · E SQUARE',
    body: 'EIPICO and E SQUARE are working together on a Pharma 4.0 initiative that brings digital transformation and robotic automation into pharmaceutical production.',
    highlights: ['Pharma 4.0 transformation', 'Digital production automation', 'EIPICO and E SQUARE collaboration'],
  },
  {
    id: 'alraed-mou', category: 'PARTNERSHIP ANNOUNCEMENT', date: 'FEATURED STORY',
    title: 'E SQUARE and Al-Raed sign a memorandum of understanding',
    description: 'A new partnership focused on automation and digital transformation across water, oil, and gas operations in the region.',
    image: alraedMou, images: [alraedMou, partnerSigning], alt: 'E SQUARE and Al-Raed representatives signing an agreement', location: 'Middle East and Africa', partners: 'Al-Raed Water and Energy Company',
    body: 'E SQUARE and Al-Raed Water and Energy Company signed a memorandum of understanding to explore automation and digital transformation opportunities across water, oil, and gas sectors.',
    highlights: ['Memorandum of understanding signing', 'Water and energy operations', 'Automation and digital transformation'],
  },
  {
    id: 'technology-ecosystem', category: 'COMPANY UPDATE', date: 'EL2 LABS',
    title: 'Growing our connected technology ecosystem',
    description: 'EL2 Labs continues to expand the platforms, integrations, and engineering capabilities behind connected industrial operations.',
    image: serviceSoftware, alt: 'Connected software platform illustration', location: 'Cairo, Egypt', partners: 'EL2 Labs',
    body: 'An overview of the software, integration, and engineering capabilities behind the connected systems we build.',
    highlights: ['Cloud and software platforms', 'Industrial integrations', 'Connected intelligence'],
  },
];
