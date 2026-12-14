const projects = [
  {
    id: 1,
    title: 'Physics-Informed Gearbox Fault Diagnosis & Digital Twin',
    slug: 'pinn-gearbox-digital-twin',
    description:
      'Physics-informed neural network for gearbox fault diagnosis with a real-time digital twin dashboard (MSc thesis research).',
    long_description:
      'Built on the public SpectraQuest Gearbox Fault Diagnosis Dataset (20 recordings, four vibration channels, ten load levels). ' +
      'Recordings were cut into 483 windows of 4,096 samples and evaluated with five-fold stratified group cross-validation, ' +
      'so no recording appears in both training and test sets. ' +
      'The PI-SCNN is a supervised CNN that reads raw four-channel windows and adds reconstruction, spectral-consistency and ' +
      'reference-frequency-band losses. These are signal-domain regularizers, not validated gearbox equations. ' +
      'It classified all 20 recordings correctly (recording-level accuracy and ROC-AUC of 1.00), but seven classical classifiers did too, ' +
      'and a model trained with classification loss alone matched it, so the results show feasibility on this benchmark, not superiority. ' +
      'A physics-inspired autoencoder failed to train and is reported as a negative result. ' +
      'The PI-SCNN runs inside a software digital-twin prototype: recorded windows are replayed from Unity 3D to a Flask API over HTTP, ' +
      'and a dashboard shows the replayed signals and the predicted condition. ' +
      'The prototype does not simulate the gearbox or use live sensors. ' +
      'The findings are written up as a manuscript that is currently under revision.',
    technologies: [
      'Python',
      'TensorFlow',
      'Physics-Informed Neural Networks',
      'Flask',
      'JavaScript',
      'WebSockets',
      'Unity 3D',
    ],
    github_url: '',
    live_url: '',
    image: '',
    gallery: [
      '/portfolio/msc_img_02.png',
      '/portfolio/msc_img_01.png',
      '/portfolio/msc_vid_01.mp4',
      '/portfolio/msc_vid_02.mp4',
    ],
    start_date: null,
    end_date: null,
    featured: true,
  },
  {
    id: 2,
    title: 'Sign Language Detection App',
    slug: 'sign-language-detection-app',
    description:
      'Real-time sign language detection mobile app built with a custom-trained YOLOv5 model.',
    long_description:
      'This research takes a first step with the American Sign Language (ASL) signs for the first ten numbers. ' +
      'A YOLOv5 model was trained on about 5,000 hand-gesture images to spot each sign and classify it live. ' +
      'Its CSPDarknet53 backbone, with Spatial Pyramid Pooling (SPP), picks out the important visual features, ' +
      'and a PANet neck combines them across levels. ' +
      'The model reported accuracy above 98%. So did the second model it was compared with, ' +
      'and YOLOv5 was chosen because it was simpler to use. ' +
      'The result became an Android app with a multilingual sign dictionary. It recognises number signs only, not full sentences. ',
    technologies: [
      'Android Studio',
      'YOLOv5',
      'Python',
      'Computer Vision',
      'Deep Learning',
      'PyCharm',
    ],
    github_url: '',
    live_url: '',
    image: '',
    gallery: [
      '/portfolio/bsc_img_8.jpeg',
      '/portfolio/bsc_img_9.jpeg',
      '/portfolio/bsc_img_7.jpeg',
      '/portfolio/bsc_img_6.jpeg',
      '/portfolio/bsc_img_5.jpeg',
      '/portfolio/bsc_img_3.jpeg',
      '/portfolio/bsc_img_2.jpeg',
      '/portfolio/bsc_img_1.jpeg',
      '/portfolio/bsc_img_4.jpeg',
      '/portfolio/bsc_img_vid.mp4',
    ],
    start_date: null,
    end_date: null,
    featured: false,
  },
]

const skills = [
  { id: 1, name: 'Python', category: 'Programming', proficiency: 90 },
  { id: 2, name: 'Java', category: 'Programming', proficiency: 75 },
  { id: 3, name: 'C', category: 'Programming', proficiency: 60 },
  { id: 4, name: 'C++', category: 'Programming', proficiency: 30 },
  { id: 11, name: 'JavaScript', category: 'Programming', proficiency: 30 },
  { id: 6, name: 'TensorFlow', category: 'AI/ML', proficiency: 85 },
  { id: 7, name: 'Physics-Informed Neural Networks', category: 'AI/ML', proficiency: 80 },
  { id: 8, name: 'Computer Vision', category: 'AI/ML', proficiency: 80 },
  { id: 9, name: 'Data Analysis', category: 'AI/ML', proficiency: 85 },
  { id: 10, name: 'YOLOv5', category: 'AI/ML', proficiency: 75 },
  { id: 11, name: 'React', category: 'Frontend', proficiency: 30 },
  { id: 12, name: 'HTML', category: 'Frontend', proficiency: 85 },
  { id: 13, name: 'CSS', category: 'Frontend', proficiency: 80 },
  { id: 14, name: 'Tailwind CSS', category: 'Frontend', proficiency: 75 },
  { id: 15, name: 'WebSockets', category: 'Backend', proficiency: 75 },
  { id: 16, name: 'Odoo', category: 'Backend', proficiency: 80 },
  { id: 17, name: 'MySQL', category: 'Databases', proficiency: 60 },
  { id: 18, name: 'PgAdmin', category: 'Databases', proficiency: 88 },
  { id: 19, name: 'PostgreSQL', category: 'Databases', proficiency: 55 },
  { id: 20, name: 'Flask', category: 'Backend', proficiency: 80 },
  { id: 21, name: 'Django', category: 'Backend', proficiency: 50 },
  { id: 21, name: 'Google Colab', category: 'Tools', proficiency: 85 },
  { id: 22, name: 'Figma', category: 'Tools', proficiency: 70 },
  { id: 23, name: 'Unity', category: 'Tools', proficiency: 65 },
]

const publications = [
  {
    id: 1,
    title: 'Study and Analysis of Deep Learning Models for the Recognition of Sign Language',
    authors: 'Azim, N., Afrin Jamema, S., and Sultana, N.',
    venue: 'Medicon Engineering Theme, 6(1), 22-32',
    year: 2024,
    abstract: '',
    publication_url: '',
    doi: '',
  },
]

const research = [
  {
    id: 1,
    title: 'Physics-Informed Gearbox Fault Diagnosis & Digital Twin',
    description:
      'MSc thesis research combining physics-informed neural networks with digital twin technology for real-time gearbox fault diagnosis.',
    methodology:
      '18-dimensional physics-informed feature extraction, PINN architecture, simulated gearbox vibration data, real-time digital twin dashboard with WebSockets and Unity 3D.',
    technologies: ['Python', 'TensorFlow', 'PINN', 'Flask', 'WebSockets', 'Unity'],
    status: 'Completed',
    publication_url: '',
  },
  {
    id: 2,
    title: 'Computer Vision for Sign Language Recognition',
    description:
      'Academic research on real-time sign language detection using YOLOv5, featured in research on computer vision applications.',
    methodology:
      'Custom-trained YOLOv5 object detection model, Android application development, multilingual sign dictionary.',
    technologies: ['YOLOv5', 'Android Studio', 'Computer Vision'],
    status: 'Completed',
    publication_url: '',
  },
]

const timeline = [
  {
    id: 1,
    title: 'Software Engineer',
    organization: 'Unisoft Systems Limited',
    description:
      'Designed, developed and maintained software modules using the Odoo framework for international and local clients. Collaborated with cross-functional teams to deliver features from requirements through deployment.',
    start_date: '2024-09-01',
    end_date: '2026-08-31',
    item_type: 'work',
  },
  {
    id: 2,
    title: 'Teacher, Mathematics & Computer Science',
    organization: 'Radius International School',
    description:
      'Taught Mathematics and Computer Science (Python) to primary-level students. Provided private STEM tutoring, tailoring instruction to individual student needs.',
    start_date: '2023-03-01',
    end_date: '2024-06-30',
    item_type: 'work',
  },
  {
    id: 3,
    title: 'MSc in Computer Science & Engineering (Data Science)',
    organization: 'Daffodil International University',
    description:
      'Specialization in Data Science. Research on physics-informed machine learning and digital twins.',
    start_date: '2025-01-01',
    end_date: '2026-04-01',
    item_type: 'education',
  },
  {
    id: 4,
    title: 'BSc in Computer Science & Engineering',
    organization: 'Daffodil International University',
    description: 'Graduated in the Top 2% of the class.',
    start_date: '2018-01-01',
    end_date: '2022-12-31',
    item_type: 'education',
  },
]

const clone = (value) => JSON.parse(JSON.stringify(value))

export const fallbackProjects = () => clone(projects)
export const fallbackProjectBySlug = (slug) =>
  clone(projects.find((p) => p.slug === slug) || null)
export const fallbackSkills = () => clone(skills)
export const fallbackPublications = () => clone(publications)
export const fallbackResearch = () => clone(research)
export const fallbackTimeline = () => clone(timeline)
