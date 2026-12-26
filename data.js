// Site content for Muhammad Usman, PhD (updated December 2026).
// Google Scholar and LinkedIn links stay hidden until their URLs are filled in below.
window.CV = (() => {
  const CV = {
    name: 'Muhammad Usman',
    full: 'Muhammad Usman, Ph.D.',
    role: 'Postdoctoral Scholar',
    dept: 'Department of Anesthesiology, Perioperative and Pain Medicine',
    deptUrl: 'https://med.stanford.edu/anesthesia.html',
    partner: 'Department of Pathology',
    partnerUrl: 'https://med.stanford.edu/pathology.html',
    org: 'Stanford University School of Medicine',
    place: 'Stanford, California',
    email: 'usmanm@stanford.edu',
    scholar: 'https://scholar.google.com/citations?user=XD83yUgAAAAJ&hl=en',
    linkedin: 'https://www.linkedin.com/in/ussmanm/',
    photo: 'photo.jpg', // drop a square photo with this name next to index.html
    saibo: 'https://www.saibodx.com/',
    tagline: 'Computer scientist building AI for diagnostic pathology.',
    profile: 'At Stanford, I co‑conceived sAIbō with Prof. Eric Yang and built it: a real-time platform that quantifies biomarkers such as HER2 and Ki‑67 from screenshots, camera images or uploaded scans, with no whole-slide scanner required. Before that, I earned my Ph.D. at Seoul National University and led AI teams at companies in Seoul. In all, I have eight years of academic and industry AI research, most of it in medical imaging.',
    metrics: { articles: 22, original: 20, reviews: 2, inPress: 1, first: 8, pathologists: 22, cases: 2000, asOf: 'December 2026' },
    modalities: ['Pathology', 'CT', 'MRI', 'Radiography', 'Ultrasound'],

    experience: [
      { role: 'Postdoctoral Scholar, Department of Pathology', org: 'Stanford University School of Medicine', place: 'Stanford, California', start: '2025-03', end: null, dates: 'Mar 2025 – present',
        sum: 'Leads an image source-agnostic AI pipeline that quantifies HER2 amplification in breast cancer specimens, and built sAIbō to deliver it.',
        points: [
          'Lead development of an image source-agnostic AI pipeline that quantifies HER2 amplification in breast cancer specimens stained by dual in situ hybridization (ISH), working with pathologists and computational scientists.',
          'Develop methods for nuclear segmentation, HER2 and CEP17 signal detection, assignment of signals to nuclei, artifact exclusion and cell-level ratio estimation.',
          'Designed and built sAIbō, the platform through which pathologists use these methods.',
          'Reported the pipeline as a USCAP 2025 abstract in Laboratory Investigation; its foundation model-based successor is accepted for platform presentation at USCAP 2027.',
          'Teach BIOS 402, An Overview of AI for Computational Pathology.'
        ] },
      { role: 'Senior AI Researcher', org: 'Heuron', place: 'Seoul, Republic of Korea', start: '2024-01', end: '2025-02', dates: 'Jan 2024 – Feb 2025',
        sum: 'Deep-learning methods for high-resolution MRI reconstruction and brain-age estimation from 3D T1-weighted MRI.',
        points: ['Developed deep-learning methods for high-resolution MRI reconstruction and for brain-age estimation from 3D T1-weighted MRI, working with physicians and research teams.'] },
      { role: 'AI R&D Team Lead', org: 'eMoldino', place: 'Seoul, Republic of Korea', start: '2023-05', end: '2023-12', dates: 'May 2023 – Dec 2023',
        sum: 'Led machine-learning models for high-volume sensor streams, predictive maintenance and manufacturing quality prediction.',
        points: ['Led development of machine-learning models for high-volume sensor streams, predictive maintenance and manufacturing quality prediction.'] },
      { role: 'AI R&D Team Lead; previously AI Research Engineer', org: 'HealthHub', place: 'Seoul, Republic of Korea', start: '2019-05', end: '2023-05', dates: 'May 2019 – May 2023',
        sum: 'Advanced from research engineer to team lead, directing medical-imaging AI from feasibility studies to hospital PACS integration.',
        points: ['Advanced from research engineer to team lead, directing medical-imaging AI development, staff development and external collaboration.', 'Led feasibility studies, algorithm development, validation, documentation and integration with hospital PACS workflows.'] },
      { role: 'Research Assistant, Department of Electrical Engineering', org: 'Information Technology University', place: 'Lahore, Pakistan', start: '2018-12', end: '2019-04', dates: 'Dec 2018 – Apr 2019',
        sum: 'A generative approach to motion correction in multishot MRI with Prof. Junaid Qadir, published first-author in Scientific Reports.',
        points: ['Developed a generative approach to motion correction in multishot MRI with Prof. Junaid Qadir, published first-author in Scientific Reports.'] }
    ],

    education: [
      { degree: 'PhD, Computer Science and Engineering', org: 'Seoul National University', place: 'Seoul, Republic of Korea', start: '2020-03', end: '2023-08', dates: 'Mar 2020 – Aug 2023', extra: 'Advisor: Prof. Yeong-Gil Shin', thesis: 'Leveraging Deep Learning Techniques for Lung Nodule Detection and Segmentation in 3D CT Scans' },
      { degree: 'MS, Electrical Engineering', org: 'COMSATS University Islamabad', place: 'Islamabad, Pakistan', start: '2016-03', end: '2018-06', dates: 'Mar 2016 – Jun 2018', thesis: 'MR Image Reconstruction and Motion Correction Using GPUs' },
      { degree: 'BS, Electronic Engineering', org: 'International Islamic University Islamabad', place: 'Islamabad, Pakistan', start: '2010-08', end: '2014-08', dates: 'Aug 2010 – Aug 2014' }
    ],

    software: {
      name: 'sAIbō', url: 'https://saibodx.com', host: 'saibodx.com',
      what: 'AI-assisted biomarker quantification for pathologists.',
      modules: ['HER2 dual ISH', 'Ki-67', 'Single-probe ISH', 'Muscle'],
      inputs: ['Pasted screenshots', 'Camera capture', 'Uploaded files'],
      review: ['Cell-level review', 'Batch processing', 'Reader–AI concordance reporting'],
      converter: 'sAIbō Converter, a companion desktop application for Windows and macOS, converts Leica/Sectra DICOM, Philips DICOM and Philips iSyntax scans to Aperio SVS on the user’s own computer.',
      formats: ['Leica/Sectra DICOM', 'Philips DICOM', 'Philips iSyntax']
    },

    pipeline: ['Nuclear segmentation', 'HER2 and CEP17 signal detection', 'Assignment of signals to nuclei', 'Artifact exclusion', 'Cell-level ratio estimation'],

    teaching: [
      { title: 'BIOS 402: An Overview of AI for Computational Pathology', role: 'Secondary Instructor (1 unit)', org: 'Stanford University School of Medicine', dates: '2025 – present', extra: 'Principal instructor: Eric Yang, MD, PhD',
        points: [
          'Autumn 2025: taught three of six lectures, on applied computational pathology and current research.',
          'Autumn 2026: taught all six lectures, from whole-slide imaging through multiple-instance learning, self-supervised learning, pathology foundation models, and vision-language and multimodal models. Prepared the slides, written notes and eight hands-on homework notebooks with worked solutions.',
          'Winter 2027: scheduled to teach.'
        ] },
      { title: 'Electrical and Electronic Circuits', role: 'Teaching Assistant', org: 'Department of Computer Science and Engineering, Seoul National University', dates: 'Autumn 2021', points: [] }
    ],
    lectures: ['Whole-slide imaging', 'Multiple-instance learning', 'Self-supervised learning', 'Pathology foundation models', 'Vision-language models', 'Multimodal models'],
    mentoring: 'Supervised AI researchers and engineers as R&D team lead at HealthHub and eMoldino; mentor trainees in medical imaging, model evaluation and scientific writing.',

    honors: [
      { t: 'Korea Dementia Research Project', d: 'Korea Dementia Research Center (Ministry of Health and Welfare; Ministry of Science and ICT), Grant RS-2024-00334574. Research contributor and corresponding author of the resulting IEEE Journal of Biomedical and Health Informatics article.' },
      { t: 'Seoul National University Global Scholarship for Korean Language', d: '2020–2021' },
      { t: 'National ICT R&D Fund Scholarship', d: 'BS Electronic Engineering, 2010–2014' }
    ],

    news: [
      { when: 'Mar 2027', what: 'Platform presentation accepted at the USCAP 116th Annual Meeting in Vancouver.' },
      { when: 'Winter 2027', what: 'Scheduled to teach BIOS 402, An Overview of AI for Computational Pathology.' },
      { when: 'Autumn 2026', what: 'Taught all six lectures of BIOS 402, with eight new hands-on homework notebooks.' },
      { when: '2026', what: 'Large language models in neonatal parenteral nutrition, published in JAMA Network Open.' },
      { when: '2026', what: 'SSMT-Net for thyroid-nodule segmentation presented at WACV 2026.' },
      { when: 'Mar 2025', what: 'Joined Stanford University School of Medicine as a postdoctoral scholar in Anesthesiology, Perioperative and Pain Medicine, working with the Department of Pathology.' }
    ],

    themes: [
      { t: 'Image source-agnostic pathology AI', d: 'Measuring tissue biomarkers such as HER2 amplification from any microscope image: slide-scanner screenshots, camera images or phone photographs.' },
      { t: 'Segmentation and detection in 3D imaging', d: 'Attention-based networks for lung-nodule detection and segmentation in CT, mandibular canals in CBCT and brain tumors in MRI.' },
      { t: 'MRI reconstruction and brain age', d: 'Deep learning for MRI reconstruction and motion correction, and for estimating biological brain age from neuroimaging.' }
    ],

    journals: [
      { a: 'Khan, T. M., Porntaveetus, T., Alinejad-Rokny, H., Iqbal, S., Usman, M., Razzak, I., & Khan, M. A. U.', y: 2026, t: 'Beyond Dice: Dataset-conditioned evaluation of medical image segmentation', v: 'Machine Intelligence Research', d: 'Review article, accepted 2026', note: 'In press', topic: 'Methods', url: 'https://doi.org/10.1007/s11633-026-1720-3' },
      { a: 'Phongpreecha, T., Vikram, C., Khor, R., Parsons, A., Reiss, J., Sankar, M. N., Ly, M., Ng, T., Mozer, M., Orcutt, A., Pedro, T., Sierras, S., Usman, M., Yang, E., Butler, J., Warren, J., Beam, K. S., Stevenson, D. K., Chock, V., Kerner, J. A., Gaskari, S., & Aghaeepour, N.', y: 2026, t: 'Large language model performance in neonatal parenteral nutrition examinations and prescribing', v: 'JAMA Network Open', d: '9(12), e2648251', topic: 'Clinical AI' },
      { a: 'Al-Wajih, E., Usman, M., & Qadir, J.', y: 2026, t: 'PHOG-Net: An interpretable and efficient hybrid CNN framework for medical image classification using gradient histogram integration', v: 'Applied Soft Computing', d: '196, 115104', topic: 'Methods' },
      { a: 'Rehman, A. U., Rehman, A., Farooq, M. U., Lee, T., Khan, T. M., Razzak, I., Gho, S. M., Lee, A., Chae, D.-K., & Usman, M.', y: 2026, t: 'SA-AVAE: A sex-aware adversarial variational autoencoder network for biological brain-age estimation in IoMT-enabled multimodal neuroimages', v: 'Internet of Things', d: '37, 101893', topic: 'MRI' },
      { a: 'Usman, M., Rehman, A., Shahid, A., Rehman, A. U., Gho, S. M., Lee, A., Khan, T. M., & Razzak, I.', y: 2026, t: 'Advancing metaverse-based healthcare with multimodal neuroimaging fusion via multi-task adversarial variational autoencoder for brain-age estimation', v: 'IEEE Journal of Biomedical and Health Informatics', d: '30(3), 1867–1875', note: 'Online 2024', first: true, topic: 'MRI' },
      { a: 'Usman, M., Rehman, A., Rehman, A. U., Shahid, A., Khan, T. M., Razzak, I., Chung, M., & Shin, Y.-G.', y: 2025, t: 'Multi-encoder self-adaptive hard attention network with maximum-intensity projections for lung-nodule segmentation', v: 'Computers in Biology and Medicine', d: '197, 111059', first: true, topic: 'CT' },
      { a: 'Farooq, M. U., Ghafoor, H., Rehman, A., Usman, M., & Chae, D.-K.', y: 2025, t: 'GDSSA-Net: A gradually deeply supervised self-ensemble attention network for IoMT-integrated thyroid-nodule segmentation', v: 'Internet of Things', d: '31, 101598', topic: 'Ultrasound' },
      { a: 'Usman, M., Rehman, A., Shahid, A., Latif, S., & Shin, Y.-G.', y: 2024, t: 'MEDS-Net: Multi-encoder-based self-distilled network with bidirectional maximum-intensity-projection fusion for lung-nodule detection', v: 'Engineering Applications of Artificial Intelligence', d: '129, 107597', first: true, topic: 'CT' },
      { a: 'Usman, M., Rehman, A., Masood, S., Khan, T. M., & Qadir, J.', y: 2024, t: 'Intelligent healthcare system for IoMT-integrated sonography: Leveraging multi-scale self-guided attention networks and dynamic self-distillation', v: 'Internet of Things', d: '25, 101065', first: true, topic: 'Ultrasound' },
      { a: 'Iqbal, S., Khan, T. M., Naqvi, S. S., Naveed, A., Usman, M., Khan, H. A., & Razzak, I.', y: 2024, t: 'LDMRes-Net: A lightweight neural network for efficient medical-image segmentation on IoT and edge devices', v: 'IEEE Journal of Biomedical and Health Informatics', d: '28(7), 3860–3871', note: 'Online 2023', topic: 'Methods' },
      { a: 'Usman, M., & Shin, Y.-G.', y: 2023, t: 'DEHA-Net: A dual-encoder-based hard-attention network with an adaptive ROI mechanism for lung-nodule segmentation', v: 'Sensors', d: '23(4), 1989', first: true, topic: 'CT' },
      { a: 'Ullah, Z., Usman, M., Latif, S., Khan, A., & Gwak, J.', y: 2023, t: 'SSMD-UNet: Semi-supervised multi-task decoders network for diabetic-retinopathy segmentation', v: 'Scientific Reports', d: '13, 9087', topic: 'Retina' },
      { a: 'Rehman, A., Usman, M., Shahid, A., Latif, S., & Qadir, J.', y: 2023, t: 'Selective deeply supervised multi-scale attention network for brain-tumor segmentation', v: 'Sensors', d: '23(4), 2346', topic: 'MRI' },
      { a: 'Ullah, Z., Usman, M., Latif, S., & Gwak, J.', y: 2023, t: 'Densely attention-mechanism-based network for COVID-19 detection in chest X-rays', v: 'Scientific Reports', d: '13, 261', topic: 'X-ray' },
      { a: 'Ullah, Z., Usman, M., & Gwak, J.', y: 2023, t: 'MTSS-AAE: Multi-task semi-supervised adversarial autoencoding for COVID-19 detection based on chest X-ray images', v: 'Expert Systems with Applications', d: '216, 119475', topic: 'X-ray' },
      { a: 'Usman, M., Rehman, A., Saleem, A. M., Jawaid, R., Byon, S. S., Kim, S. H., Lee, B. D., Heo, M.-S., & Shin, Y.-G.', y: 2022, t: 'Dual-stage deeply supervised attention-based convolutional neural networks for mandibular-canal segmentation in CBCT scans', v: 'Sensors', d: '22(24), 9877', first: true, topic: 'CT' },
      { a: 'Ullah, Z., Usman, M., Jeon, M., & Gwak, J.', y: 2022, t: 'Cascade multiscale residual attention CNNs with adaptive ROI for automatic brain-tumor segmentation', v: 'Information Sciences', d: '608, 1541–1556', topic: 'MRI' },
      { a: 'Lee, M. S., Kim, Y. S., Kim, M., Usman, M., Byon, S. S., Kim, S. H., Lee, B. I., & Lee, B. D.', y: 2021, t: 'Evaluation of the feasibility of explainable computer-aided detection of cardiomegaly on chest radiographs using deep learning', v: 'Scientific Reports', d: '11, 16885', topic: 'X-ray' },
      { a: 'Usman, M., Lee, B. D., Byon, S. S., Kim, S. H., Lee, B. I., & Shin, Y.-G.', y: 2020, t: 'Volumetric lung-nodule segmentation using adaptive ROI with multi-view residual learning', v: 'Scientific Reports', d: '10, 12839', first: true, topic: 'CT' },
      { a: 'Usman, M., Latif, S., Asim, M., Lee, B. D., & Qadir, J.', y: 2020, t: 'Retrospective motion correction in multishot MRI using a generative adversarial network', v: 'Scientific Reports', d: '10, 4786', first: true, topic: 'MRI' },
      { a: 'Latif, S., Usman, M., Manzoor, S., Iqbal, W., Qadir, J., Tyson, G., Castro, I., Razi, A., Boulos, M. N. K., Weller, A., & Crowcroft, J.', y: 2020, t: 'Leveraging data science to combat COVID-19: A comprehensive review', v: 'IEEE Transactions on Artificial Intelligence', d: '1(1), 85–103', topic: 'Review' },
      { a: 'Latif, S., Usman, M., Rana, R., & Qadir, J.', y: 2018, t: 'Phonocardiographic sensing using deep learning for abnormal-heartbeat detection', v: 'IEEE Sensors Journal', d: '18(22), 9393–9400', topic: 'Signals' }
    ],

    preprints: [
      { a: 'Khan, T. M., Porntaveetus, T., Alinejad-Rokny, H., Iqbal, S., Usman, M., & Razzak, I.', y: 2026, t: 'LEG-DINO: Local-evidence-governed DINO fusion for reliable dense prediction in medical image segmentation', v: 'Under review, Expert Systems with Applications', d: 'SSRN 7299983', topic: 'Methods' },
      { a: 'Rehman, A. U., Farooq, M. U., Rehman, A., Qadir, J., Willette, A., Abu Qahouq, J., Riaz, I. B., Yang, E., Usman, M., & Chae, D.-K.', y: 2026, t: 'Complementing morphometric learning with a frozen MRI foundation model for brain age estimation', v: 'arXiv', d: 'arXiv:2612.32929', topic: 'MRI', url: 'https://arxiv.org/abs/2612.32929' },
      { a: 'Rehman, A., Farooq, M. U., Rehman, A. U., Usman, M., Qadir, J., & Chae, D.-K.', y: 2026, t: 'eTransUNet: Enhancing encoder–decoder segmentation with progressive transformers and adaptive attention mechanism', v: 'arXiv', d: 'arXiv:2612.32910', topic: 'Methods', url: 'https://arxiv.org/abs/2612.32910' },
      { a: 'Rehman, A., Farooq, M. U., Rehman, A. U., Usman, M., Qadir, J., & Chae, D.-K.', y: 2026, t: 'HADDS-Net: Hybrid attention-based dual-branch dynamically self-distilled network for knee-osteoarthritis grading', v: 'arXiv', d: 'arXiv:2612.32908', topic: 'X-ray', url: 'https://arxiv.org/abs/2612.32908' }
    ],

    conferences: [
      { a: 'Usman, M., Tokuyama, M. A., Dussaq, A., Phongpreecha, T., Aghaeepour, N., & Yang, E. J.', y: 2027, t: 'Platform presentation (details embargoed until presented)', v: 'USCAP 116th Annual Meeting, Vancouver', d: 'March 16, 2027', first: true, topic: 'Pathology', embargo: true },
      { a: 'Farooq, M. U., Rehman, A. U., Rehman, A., Usman, M., & Chae, D.-K.', y: 2026, t: 'SSMT-Net: A semi-supervised multitask transformer-based network for thyroid-nodule segmentation in ultrasound images', v: 'IEEE/CVF Winter Conference on Applications of Computer Vision (WACV)', d: '6069–6079', topic: 'Ultrasound' },
      { a: 'Usman, M., Tokuyama, M., Bean, G., Dussaq, A., Montine, T., Phongpreecha, T., Aghaeepour, N., & Yang, E.', y: 2025, t: 'Reducing barriers to AI deployment in pathology: An image source-agnostic AI pipeline for quantifying HER2 amplification', v: 'USCAP 2025, abstract 1575. Laboratory Investigation', d: '105(3), 103817', first: true, topic: 'Pathology' },
      { a: 'Usman, M., & Gho, S. M.', y: 2025, t: 'Complex Swin Transformer for accelerating enhanced SMWI reconstruction', v: 'ISMRM Annual Meeting & Exhibition', d: 'Abstract 2651', first: true, topic: 'MRI' },
      { a: 'Usman, M., Shin, I., & Gho, S. M.', y: 2024, t: 'Deeply supervised multitask autoencoder for brain-age estimation using 3D T1-weighted MRI', v: 'International Congress on MRI', d: '', first: true, topic: 'MRI' },
      { a: 'Latif, S., Qayyum, A., Usman, M., & Qadir, J.', y: 2018, t: 'Cross-lingual speech-emotion recognition: Urdu vs. Western languages', v: 'International Conference on Frontiers of Information Technology', d: '88–93', topic: 'Signals' },
      { a: 'Latif, S., Asim, M., Usman, M., Qadir, J., & Rana, R.', y: 2018, t: 'Automating motion correction in multishot MRI using generative adversarial networks', v: 'Medical Imaging Meets NeurIPS', d: 'arXiv:1811.09750', topic: 'MRI', url: 'https://arxiv.org/abs/1811.09750' },
      { a: 'Usman, M., Latif, S., & Qadir, J.', y: 2017, t: 'Using deep autoencoders for facial-expression recognition', v: '13th International Conference on Emerging Technologies', d: '1–6', first: true, topic: 'Methods' }
    ],

    chapter: { a: 'Latif, S., Khan, M. Y., Qayyum, A., Qadir, J., Usman, M., Ali, S. M., Abbasi, Q. H., & Imran, M. A.', y: 2018, t: 'Mobile technologies for managing non-communicable diseases in developing countries', v: 'In S. Paiva (Ed.), Mobile Applications and Solutions for Social Inclusion. IGI Global', d: 'pp. 261–287', topic: 'Review' },

    reviewer: ['IEEE Transactions on Medical Imaging', 'IEEE Transactions on Artificial Intelligence', 'Pattern Recognition', 'Scientific Data', 'npj Digital Medicine', 'Artificial Intelligence in Medicine', 'Medical Physics', 'Engineering Applications of Artificial Intelligence', 'Computer Methods and Programs in Biomedicine', 'IEEE Sensors Journal', 'Neurocomputing', 'Internet of Things', 'Biomedical Signal Processing and Control', 'Multimedia Tools and Applications', 'Metabolites', 'Sensors'],
    methods: ['Whole-slide and microscope image analysis', 'Segmentation, detection and quantification', 'Foundation-model adaptation and distillation', 'Transformers and CNNs', 'Generative models', 'Self- and semi-supervised learning', 'Multimodal learning', 'Model evaluation'],
    tools: ['Python', 'PyTorch', 'TensorFlow/Keras', 'OpenSlide', 'QuPath', 'OpenCV', 'VTK', 'MATLAB', 'C/C++', 'Linux', 'Git', 'Docker', 'REST APIs', 'AWS', 'MySQL', 'MongoDB']
  };

  // ---------- helpers ----------
  CV.esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  CV.au = a => CV.esc(a).replace(/Usman, M\./g, '<b class="me">Usman, M.</b>');
  CV.split = a => a.replace(/,?\s&\s/, ', ').split(/\.,\s/).map(x => x.trim().replace(/\.?$/, '.'));
  CV.all = () => [
    ...CV.journals.map(p => ({ ...p, type: 'Journal' })),
    ...CV.preprints.map(p => ({ ...p, type: 'Preprint' })),
    ...CV.conferences.map(p => ({ ...p, type: 'Conference' })),
    { ...CV.chapter, type: 'Book chapter' }
  ];
  CV.count = (list, key) => list.reduce((m, p) => { const k = typeof key === 'function' ? key(p) : p[key]; m[k] = (m[k] || 0) + 1; return m; }, {});
  CV.coauthors = () => {
    const m = {};
    CV.all().filter(p => !p.embargo).forEach(p => CV.split(p.a).forEach(n => { if (n !== 'Usman, M.') m[n] = (m[n] || 0) + 1; }));
    return Object.entries(m).sort((x, y) => y[1] - x[1] || x[0].localeCompare(y[0]));
  };
  // A citation line as HTML. opts: {venueTag:'i'}
  CV.cite = p => {
    const t = p.url ? `<a href="${CV.esc(p.url)}">${CV.esc(p.t)}</a>` : CV.esc(p.t);
    return `<span class="au">${CV.au(p.a)}</span> (${p.y}). <span class="ti">${t}</span>. <i>${CV.esc(p.v)}</i>${p.d ? ', ' + CV.esc(p.d) : ''}.${p.note ? ' ' + CV.esc(p.note) + '.' : ''}`;
  };
  // Months since Jan 2010, for timelines. "Now" is the CV date.
  CV.now = '2026-12';
  CV.m = s => { const [y, mo] = (s || CV.now).split('-').map(Number); return (y - 2010) * 12 + (mo - 1); };
  return CV;
})();
