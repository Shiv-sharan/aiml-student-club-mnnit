import peerMentoringImg from '../assets/peer-mentoring.jpg';
import mechAiHackathonImg from '../assets/mech-ai-hackathon.jpg';
import moment1Img from '../assets/moment-1.jpg';
import moment2Img from '../assets/moment-2.jpg';
import moment3Img from '../assets/moment-3.jpg';
import moment4Img from '../assets/moment-4.jpg';
import moment5Img from '../assets/moment-5.jpg';
import moment6Img from '../assets/moment-6.jpg';

export const DEFAULT_EVENT_IMAGE = peerMentoringImg;

export const INITIAL_EVENTS = [
  {
    id: 'peer-mentoring-2026',
    title: 'Peer Mentoring Classes: Python to Physics-Informed ML',
    category: 'Mentorship',
    badge: 'WEEKLY MENTORSHIP TRACK',
    dateText: 'Weekly Track • Schedule TBA',
    countdownTarget: null,
    venue: 'MED Seminar Hall & Hybrid (Google Meet)',
    image: peerMentoringImg,
    description:
      'Official AIML Student Club peer mentorship series taking Mechanical & PIE students from Python, NumPy, and Pandas fundamentals to Scikit-Learn, PyTorch, and solving Navier-Stokes PDEs with DeepXDE.',
    highlights: [
      'Module 1: Python, NumPy & Pandas',
      'Module 2: Classical ML & XGBoost',
      'Module 3: Deep Learning & CNNs',
      'Module 4: PINNs & DeepXDE',
    ],
    mentors: 'Krish Das, Shiv Sharan Shukla, Pranjal Pal & Sudipta',
  },
  {
    id: 'mech-ai-hackathon-2026',
    title: 'Mech-AI Hackathon 2026: Intelligent Machines & SciML',
    category: 'Hackathon',
    badge: 'FLAGSHIP 6-HR SPRINT',
    dateText: '03 Dec 2026 • 6-Hour Sprint',
    countdownTarget: '2026-12-03T09:00:00+05:30',
    venue: 'CAD/CAM Lab & MP Hall, MNNIT Allahabad',
    image: mechAiHackathonImg,
    description:
      'Build real-world engineering AI solutions in a focused 6-hour sprint! Official problem tracks span Predictive Bearing RUL, Gear Safety Classification, SmartFreight Supply Chain Risk, Empty Room Energy Detection, Crop Yield Advisory, and Official Email RAG.',
    highlights: [
      'Track 1: Rotating Machinery RUL & Gear Safety',
      'Track 2: Crop Yield & Empty Room Energy',
      'Track 3: SmartFreight Risk & Email Intelligence RAG',
      'Mentorship + Datasets Provided',
    ],
    mentors: 'Faculty Advisors & Senior AIML Student Club Coordinators',
  },
];

export const INITIAL_MOMENTS = [
  {
    id: 'm1',
    tag: 'MOMENT 01 // SCIML LAB',
    title: 'Navier-Stokes Surrogate Flow Mesh',
    subtitle: 'Solving CFD airflow around UCI Airfoils 100× faster with PINNs',
    metric: 'L₂ Error < 0.04%',
    accent: 'cyan',
    image: moment1Img,
    details:
      'Our Physics-Informed ML group trains neural networks constrained by conservation of mass and momentum (Navier-Stokes PDEs) using DeepXDE, cutting computational fluid dynamics simulation time from hours to milliseconds.',
  },
  {
    id: 'm2',
    tag: 'MOMENT 02 // PEER MENTORSHIP',
    title: 'Peer Mentoring Bootcamp Sessions',
    subtitle: 'Bridging classical CAD & thermodynamics to Python & PyTorch',
    metric: '150+ Attendees',
    accent: 'amber',
    image: moment2Img,
    details:
      'Senior student coordinators mentor 1st and 2nd-year Mechanical & PIE students step-by-step from NumPy data manipulation to training deep neural networks on real industrial datasets.',
  },
  {
    id: 'm3',
    tag: 'MOMENT 03 // AUTONOMOUS SYSTEMS',
    title: 'Autonomous Rover & Generative Lattice',
    subtitle: 'ROS 2 SLAM navigation meets generative additive manufacturing',
    metric: '240 Hz Control',
    accent: 'teal',
    image: moment3Img,
    details:
      'Integrating LiDAR/camera sensor fusion in ROS 2 with topology-optimized 3D-printed chassis components generated via diffusion and variational autoencoders.',
  },
  {
    id: 'm4',
    tag: 'MOMENT 04 // IIoT PROGNOSTICS',
    title: 'NASA Turbofan RUL Digital Twin',
    subtitle: 'Remaining Useful Life estimation on C-MAPSS jet engine sensors',
    metric: '98.4% RUL Score',
    accent: 'cyan',
    image: moment4Img,
    details:
      'Time-series anomaly detection and Remaining Useful Life (RUL) prediction across 21 turbofan sensor channels using LSTM, Isolation Forest, and Gradient Boosting.',
  },
  {
    id: 'm5',
    tag: 'MOMENT 05 // SUSTAINABILITY AI',
    title: 'Net-Zero Emissions & Groundwater AI',
    subtitle: 'High-precision LightGBM & Gemini-assisted environmental forecasting',
    metric: '0.9993 ROC-AUC',
    accent: 'amber',
    image: moment5Img,
    details:
      'Club members built high-accuracy district groundwater depletion forecasters and corporate travel emission classifiers supporting Net Zero 2030 sustainability goals.',
  },
  {
    id: 'm6',
    tag: 'MOMENT 06 // MANUFACTURING VISION',
    title: 'Real-Time Weld & Surface Metrology',
    subtitle: 'Automated optical defect detection using YOLOv8 and OpenCV',
    metric: '120 FPS Inference',
    accent: 'teal',
    image: moment6Img,
    details:
      'High-speed convolutional neural networks inspecting metallic surfaces, micro-cracks, and weld seams in real time for smart factory quality assurance.',
  },
];

export const CORE_DOMAINS = [
  {
    id: 'sciml',
    code: 'DOMAIN 01 // SCIML & PINNS',
    title: 'Physics-Informed ML (SciML)',
    short: 'Solving Navier-Stokes & heat PDEs faster with neural networks and DeepXDE.',
    description:
      'Solving partial differential equations (Navier-Stokes, heat transfer, and structural mechanics equations) faster using Physics-Informed Neural Networks (PINNs), Neural Operators, and DeepXDE by embedding physical conservation laws directly into the loss function.',
    simLabel: 'LIVE PINN STREAMLINE & PDE COLLOCATION SOLVER',
    tools: ['DeepXDE', 'PyTorch', 'JAX', 'Fourier Neural Operators', 'SciPy', 'MATLAB PDE'],
    apps: [
      '• 2D/3D Airfoil CFD velocity & pressure field surrogate modeling',
      '• Inverse heat conduction parameter discovery in turbine blades',
      '• Mesh-free stress analysis for mechanical structures',
    ],
  },
  {
    id: 'robotics',
    code: 'DOMAIN 02 // ROBOTICS & CONTROL',
    title: 'Robotics & Autonomous Systems',
    short: 'Integrating ROS 2, sensor fusion, vision, and RL for dynamic control.',
    description:
      'Integrating Robot Operating System (ROS 2), multi-modal sensor fusion (LiDAR, IMU, depth cameras), computer vision, and Deep Reinforcement Learning (PPO/SAC) for kinematics, path planning, and dynamic control of autonomous rovers and robotic manipulators.',
    simLabel: 'LIVE ROS 2 KINEMATIC TRAJECTORY & RL TARGET TRACKING',
    tools: ['ROS 2 Humble', 'Gazebo / Isaac Sim', 'Stable-Baselines3', 'OpenCV', 'Simulink RL'],
    apps: [
      '• Autonomous 6-DOF robotic arm inverse kinematics via RL',
      '• Unstructured terrain rover SLAM and obstacle avoidance',
      '• Sim-to-Real transfer for mechatronic actuators',
    ],
  },
  {
    id: 'iiot',
    code: 'DOMAIN 03 // PREDICTIVE MAINTENANCE',
    title: 'Predictive Maintenance (IIoT)',
    short: 'Time-series analysis & Remaining Useful Life (RUL) for turbomachinery.',
    description:
      'Time-series vibration analysis, acoustic fault diagnostics, and Remaining Useful Life (RUL) estimation for turbomachinery, rolling-element bearings, and industrial gearboxes using sensor telemetry.',
    simLabel: 'LIVE TURBOFAN VIBRATION SPECTRUM & RUL DEGRADATION CURVE',
    tools: ['NASA C-MAPSS', 'CWRU Bearing Data', 'Isolation Forest', 'XGBoost', 'Librosa', 'Streamlit'],
    apps: [
      '• NASA Turbofan jet engine Remaining Useful Life (RUL) prognostics',
      '• Rolling bearing inner/outer race fault classification via FFT & CNNs',
      '• Acoustic engine knock & anomaly detection dashboards',
    ],
  },
  {
    id: 'gendesign',
    code: 'DOMAIN 04 // GENERATIVE DESIGN',
    title: 'Generative Design',
    short: 'Utilizing GANs and diffusion models to optimize CAD for 3D printing.',
    description:
      'Utilizing Generative Adversarial Networks (GANs), Variational Autoencoders (VAEs), and 3D diffusion models coupled with topology optimization to synthesize lightweight, high-strength mechanical components for additive manufacturing.',
    simLabel: 'LIVE TOPOLOGY OPTIMIZATION & LATTICE STRESS DISTRIBUTION',
    tools: ['ABC 3D CAD Dataset', 'PyTorch3D', 'PointNet++', 'Topology Optimization', 'Fusion 360 API'],
    apps: [
      '• Automated mass reduction of aerospace brackets under load constraints',
      '• Metamaterial lattice generation for high energy absorption',
      '• 3D B-Rep CAD mesh synthesis and drag minimization',
    ],
  },
  {
    id: 'vision',
    code: 'DOMAIN 05 // MANUFACTURING VISION',
    title: 'Vision in Manufacturing',
    short: 'Real-time defect detection, weld inspection, and optical metrology via CNNs.',
    description:
      'Real-time surface defect detection, automated ultrasonic/optical weld inspection, and sub-millimeter optical metrology on production lines using Convolutional Neural Networks (CNNs) and Vision Transformers.',
    simLabel: 'LIVE OPTICAL METROLOGY & CNN WELD DEFECT SCANNER',
    tools: ['YOLOv8', 'OpenCV', 'PyTorch Vision', 'Segment Anything (SAM)', 'FastAPI'],
    apps: [
      '• Real-time micro-crack and porosity detection in robotic welds',
      '• Automated dimensional tolerance verification via camera calibration',
      '• High-speed conveyor sorting and safety compliance monitoring',
    ],
  },
];

export const PROJECTS_DATA = [
  {
    id: 'p1',
    title: 'AI Assisted Document Processing',
    category: 'Featured',
    badge: 'OFFICIAL SITE SHOWCASE',
    authors: 'AIML Student Club Core Team',
    branch: 'Mechanical Engineering, MNNIT',
    metrics: 'Automated OCR + LLM Extraction',
    description:
      'Developing an all-round intelligent document processing pipeline to eliminate stacks of physical paperwork from administrative and engineering desks and ensure instant semantic searchability and structured accessibility.',
    tags: ['Python', 'OCR', 'RAG / LLM', 'Document AI', 'FastAPI'],
  },
  {
    id: 'p2',
    title: 'AI Time Table Builder & Resource Optimizer',
    category: 'Featured',
    badge: 'OFFICIAL SITE SHOWCASE',
    authors: 'AIML Student Club Core Team',
    branch: 'Mechanical Engineering, MNNIT',
    metrics: 'Zero-Conflict Lab & Room Allocation',
    description:
      'An AI-driven constraint satisfaction and evolutionary optimization model to generate optimal departmental timetables for lectures, CAD/CAM labs, and faculty schedules for superior resource management.',
    tags: ['Genetic Algorithms', 'Constraint Optimization', 'Python', 'Scheduling AI'],
  },
  {
    id: 'ps1',
    title: 'Crop Yield Prediction & Irrigation Advisory',
    category: 'Climate & Energy',
    badge: 'HACKATHON PS-1 • AGRI & CLIMATE',
    authors: 'AIML Student Club • Problem Track 1',
    branch: 'Mechanical & PIE, MNNIT',
    metrics: 'RMSE & MAPE • 17,510 Train / 2,179 Test Rows',
    description:
      'Forecasts seasonal crop yields from historical agriculture (1997–2017), daily rainfall, and soil chemistry (2,200 rows across 22 crops, N/P/K/pH) using Rainfall Deviation %, Growing Degree Days (GDD), and RF/XGBoost + LSTM/GRU models, outputting Safe, Monitor, or Irrigate Now advisories.',
    tags: ['XGBoost', 'LSTM / GRU', 'GDD Indices', 'Soil N/P/K', 'Irrigation Advisory'],
    driveUrl: 'https://drive.google.com/drive/folders/1gP_PAqbzUtqa9mfskQ5sd2kBJZGt5kyN',
  },
  {
    id: 'ps2',
    title: 'Gear Safety Classifier (Lewis Bending Stress AI)',
    category: 'Mechanical & IIoT',
    badge: 'HACKATHON PS-2 • MECHANICAL DESIGN',
    authors: 'AIML Student Club • Problem Track 2',
    branch: 'Mechanical Engineering, MNNIT',
    metrics: '600 Spur Gears • 5-Fold Stratified CV',
    description:
      'Predicts whether 20° full-depth spur gear designs (600 designs across module m, teeth z, face width b, torque T, RPM, Sut, and temperature) fall into High Risk (Safety Index < 1.0) or Safer using Lewis form factor validation and threshold-tuned classifiers minimizing missed failures.',
    tags: ['Lewis Stress', '5-Fold CV', 'Threshold Tuning', 'Mechanical Design', 'Scikit-Learn'],
    driveUrl: 'https://drive.google.com/drive/folders/1gP_PAqbzUtqa9mfskQ5sd2kBJZGt5kyN',
  },
  {
    id: 'ps3',
    title: 'Empty Room Energy Detection (ROBOD Analytics)',
    category: 'Climate & Energy',
    badge: 'HACKATHON PS-3 • SMART BUILDINGS',
    authors: 'AIML Student Club • Problem Track 3',
    branch: 'Mechanical & Energy Systems, MNNIT',
    metrics: 'Macro-F1 0.8827+ • 39,168 Sensor Windows',
    description:
      'Software-only 5-minute room occupancy classification across 5 lecture, office, and library spaces (ROBOD SDE4 dataset) fusing CO₂, sound, Wi-Fi counts, illuminance, and HVAC telemetry so unattended spaces consuming > 1.5x standby power are automatically flagged.',
    tags: ['Macro-F1', 'Occupancy AI', 'XGBoost / GRU', 'HVAC Telemetry', 'Energy Waste'],
    driveUrl: 'https://drive.google.com/drive/folders/1gP_PAqbzUtqa9mfskQ5sd2kBJZGt5kyN',
  },
  {
    id: 'ps4',
    title: 'AI-Powered Official Email Intelligence System',
    category: 'LLMs & NLP',
    badge: 'HACKATHON PS-4 • AGENTIC RAG',
    authors: 'AIML Student Club • Problem Track 4',
    branch: 'AIML Student Club, MNNIT',
    metrics: 'Source-Grounded RAG • Thread & Action Graph',
    description:
      'Ingests unstructured college department emails and attachments (emails.csv + attachments/) to reconstruct topic threads, summarize long chains, extract decisions, approvals, action owners, and deadlines, and provide natural-language citation-grounded RAG retrieval.',
    tags: ['LLMs', 'RAG Search', 'Embeddings', 'Thread Reconstruction', 'Agentic AI'],
    driveUrl: 'https://drive.google.com/drive/folders/1gP_PAqbzUtqa9mfskQ5sd2kBJZGt5kyN',
  },
  {
    id: 'ps5',
    title: 'SmartFreight: Predictive Supply Chain & Delay Risk Engine',
    category: 'Mechanical & IIoT',
    badge: 'HACKATHON PS-5 • LOGISTICS AI',
    authors: 'AIML Student Club • Problem Track 5',
    branch: 'PIE & Supply Chain Analytics, MNNIT',
    metrics: 'ROC-AUC + F1 • FastAPI + 3D Streamlit',
    description:
      'Pre-dispatch late-delivery classifier (XGBClassifier on DataCo Supply Chain data) served via a FastAPI Pydantic feasibility gate, combining Geopy/Nominatim geodesic distances from Delhi HQ, Open-Meteo arrival weather delay penalties, and a 3D Streamlit telemetry map.',
    tags: ['XGBoost', 'FastAPI', 'Geopy', 'Open-Meteo', 'Streamlit 3D'],
    driveUrl: 'https://drive.google.com/drive/folders/1gP_PAqbzUtqa9mfskQ5sd2kBJZGt5kyN',
  },
  {
    id: 'ps6',
    title: 'Predictive Maintenance & RUL Estimation for Rotating Machinery',
    category: 'Mechanical & IIoT',
    badge: 'HACKATHON PS-6 • IIOT PROGNOSTICS',
    authors: 'AIML Student Club • Problem Track 6',
    branch: 'Mechanical Engineering, MNNIT',
    metrics: 'RMSE + PHM Score • IMS, CWRU & FEMTO',
    description:
      'Hybrid bearing Remaining Useful Life (RUL) regressor and fault classifier (inner_race, outer_race, ball, healthy) across 3,160 training and 1,550 unseen FEMTO/CWRU windows using RMS, kurtosis, crest factor, BPFO/BPFI/BSF/FTF envelope frequencies, and maintenance policies.',
    tags: ['RUL Estimation', 'Bearing Faults', 'Envelope FFT', 'FEMTO Generalization', 'PHM Score'],
    driveUrl: 'https://drive.google.com/drive/folders/1gP_PAqbzUtqa9mfskQ5sd2kBJZGt5kyN',
  },
];

export const FACULTY_MENTORS = [
  { name: 'Prof. Rajeev Srivastava', role: 'Faculty Mentor', dept: 'Head, Mechanical Engineering Department' },
  { name: 'Prof. Samir Saraswati', role: 'Faculty Mentor', dept: 'Dept. of Mechanical Engineering' },
  { name: 'Dr. Vibhuti Bhushan Pandey', role: 'Faculty Mentor', dept: 'Dept. of Mechanical Engineering' },
  { name: 'Dr. Abhijit Sadhu', role: 'Faculty Mentor', dept: 'Dept. of Mechanical Engineering' },
  { name: 'Dr. Skylab Bhore', role: 'Faculty Mentor', dept: 'Dept. of Mechanical Engineering' },
  { name: 'Dr. Mandeep Dhanda', role: 'Faculty Mentor', dept: 'Dept. of Mechanical Engineering' },
  { name: 'Dr. Nagarjuna Kumma', role: 'Faculty Mentor', dept: 'Dept. of Mechanical Engineering' },
];

export const STUDENT_COORDINATORS = [
  { name: 'Krish Das', role: 'Student Coordinator' },
  { name: 'Shiv Sharan Shukla', role: 'Student Coordinator' },
  { name: 'Pooja Arjun', role: 'Student Coordinator' },
  { name: 'Pranjal Pal', role: 'Student Coordinator' },
  { name: 'Pratyaksh Tiwari', role: 'Student Coordinator' },
  { name: 'Sudipta', role: 'Student Coordinator' },
  { name: 'Aditya Ranjan', role: 'Student Coordinator' },
  { name: 'Ashutosh Singh', role: 'Student Coordinator' },
  { name: 'Devank Awasthi', role: 'Student Coordinator' },
  { name: 'Himanshu Gond', role: 'Student Coordinator' },
];

export const RESOURCE_DETAILS = {
  courses: {
    title: 'Courses, Foundations & Cloud Workbenches',
    subtitle: '// DIRECT LINKS TO ALL CURATED UNIVERSITY TRACKS & NOTES',
    items: [
      { name: 'MIT OCW 18.06: Linear Algebra (Prof. Gilbert Strang)', tag: 'Foundations', desc: 'Matrix theory, eigenvalues, SVD, and linear transformations powering ML & mechanics.', url: 'https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/' },
      { name: 'Python Data Science Handbook (Jake VanderPlas)', tag: 'Python & Data', desc: 'Complete interactive reference for IPython, NumPy, Pandas, Matplotlib, and Scikit-Learn.', url: 'https://jakevdp.github.io/PythonDataScienceHandbook/' },
      { name: 'SciPy Lecture Notes', tag: 'Scientific Python', desc: 'Comprehensive tutorials on numerical computing with NumPy, SciPy, and SymPy.', url: 'https://scipy-lectures.org/' },
      { name: 'Machine Learning Specialization (Andrew Ng)', tag: 'Classical ML', desc: 'Supervised & unsupervised learning, decision trees, recommenders, and foundational RL.', url: 'https://www.coursera.org/specializations/machine-learning-introduction' },
      { name: 'StatQuest with Josh Starmer', tag: 'Intuitive Math', desc: 'Clear visual breakdowns of statistics, regression, XGBoost, PCA, and neural networks.', url: 'https://www.youtube.com/@statquest' },
      { name: 'Stanford CS229: Machine Learning', tag: 'Stanford', desc: 'Supervised & unsupervised learning, probabilistic models, SVMs, and learning theory.', url: 'https://see.stanford.edu/Course/CS229' },
      { name: 'Fast.ai: Practical Deep Learning for Coders', tag: 'Hands-On PyTorch', desc: 'Top-down practical approach to training vision, tabular, and NLP deep learning models.', url: 'https://course.fast.ai/' },
      { name: 'Deep Learning Specialization (DeepLearning.AI)', tag: 'Deep Learning', desc: 'Deep neural architectures, optimization, CNNs, RNNs, LSTMs, and sequence attention.', url: 'https://www.coursera.org/specializations/deep-learning' },
      { name: 'NPTEL: Scientific ML for Computational Mechanics', tag: 'NPTEL • PINNs', desc: 'Physics-Informed Neural Networks and data-driven computational mechanics from NPTEL.', url: 'https://elearn.nptel.ac.in/product-page/scientific-machine-learning-for-computational-mechanics-physics-informed-neural' },
      { name: 'DeepXDE Documentation & Tutorials', tag: 'SciML Core', desc: 'Solve forward and inverse PDEs (Navier-Stokes, heat transfer) with neural networks.', url: 'https://deepxde.readthedocs.io/' },
      { name: 'MIT 18.337: Parallel Computing & Scientific ML', tag: 'MIT SciML', desc: 'Differential equation solvers, neural ODEs, and high-performance scientific ML.', url: 'https://book.sciml.ai/course/' },
      { name: 'MIT 6.843: Robotic Manipulation (Prof. Russ Tedrake)', tag: 'Robotics', desc: 'Kinematics, perception, trajectory optimization, and closed-loop force control.', url: 'https://manipulation.csail.mit.edu/' },
      { name: 'OpenAI Spinning Up in Deep RL', tag: 'Reinforcement Learning', desc: 'Practical guide and PyTorch implementations for PPO, TRPO, DDPG, TD3, and SAC.', url: 'https://spinningup.openai.com/' },
      { name: 'Stanford CS237A: Principles of Robot Autonomy', tag: 'Autonomy', desc: 'Localization, perception, SLAM, planning, and control for autonomous robots.', url: 'https://stanfordasl.github.io/aa274a/' },
      { name: 'Data-Driven Science & Engineering (Prof. Steve Brunton)', tag: 'SciML & Control', desc: 'SVD, SINDy, Dynamic Mode Decomposition (DMD), fluid modeling, and data-driven control.', url: 'https://www.youtube.com/@Eigensteve' },
      { name: 'Google Colab Cloud Notebooks', tag: 'Free GPUs', desc: 'Run Python, PyTorch, and Scikit-Learn notebooks directly in the cloud with GPU access.', url: 'https://colab.research.google.com/' },
      { name: 'Kaggle Competitions & Kernels', tag: 'Cloud Compute', desc: 'Real-world ML competitions, community notebooks, and free weekly GPU compute.', url: 'https://www.kaggle.com/' },
      { name: 'Hugging Face Hub', tag: 'Open Models', desc: 'Hosted pretrained transformers, open datasets, diffusers, and interactive Spaces.', url: 'https://huggingface.co/' },
      { name: 'Orange Data Mining Software', tag: 'No-Code ML', desc: 'Interactive visual workflow tool for exploratory analysis and rapid ML prototyping.', url: 'https://orangedatamining.com/' },
      { name: 'Orange Data Mining Video Tutorials', tag: 'Workflows', desc: 'Step-by-step YouTube playlist for building visual data science workflows in Orange.', url: 'https://www.youtube.com/playlist?list=PLmNPvQr9Tf-ZSDLwOzxpvY-RoTbYhTAzO' },
      { name: 'ML_Algorithms Study Reference PDF (MIT CTL)', tag: 'PDF Guide', desc: 'Concise reference PDF covering supervised, unsupervised, and ensemble ML algorithms.', url: 'https://drive.google.com/file/d/1lgj781DbB4UjQEEDiwX7iwgAyywxKb3g/view' },
      { name: 'AIML Student Club Cloud Resource Archive', tag: 'Club Drive', desc: 'Direct Google Drive archive of club decks, foundational notes, and starter files.', url: 'https://drive.google.com/drive/folders/1NBV5A65RnlKEnaAO5kFrlMgfzOq36LNB' },
    ],
  },
  datasets: {
    title: 'Mechanical & SciML Datasets Directory',
    subtitle: '// DIRECT BENCHMARK ENGINEERING & IIOT DATABASES',
    items: [
      { name: 'NASA C-MAPSS Turbofan Engine Degradation Dataset', tag: 'Prognostics & RUL', desc: 'Multi-sensor time-series run-to-failure trajectories for aircraft gas turbine engines.', url: 'https://www.kaggle.com/datasets/bishals098/nasa-turbofan-engine-degradation-simulation' },
      { name: 'CWRU Bearing Vibration Data Center', tag: 'Vibration IIoT', desc: 'Accelerometer vibration recordings for normal, inner-race, outer-race, and ball bearing defects.', url: 'https://engineering.case.edu/bearingdatacenter' },
      { name: 'UCI Airfoil Self-Noise Dataset', tag: 'Aerodynamics', desc: 'NASA aerodynamic and acoustic test data of NACA 0012 airfoils across speeds and angles.', url: 'https://archive.ics.uci.edu/dataset/291/airfoil+self+noise' },
      { name: 'ABC Dataset: 1,000,000+ 3D CAD Models', tag: '3D Generative CAD', desc: 'Large-scale Boundary Representation (B-Rep) and mesh collection for geometric deep learning.', url: 'https://deep-geometry.github.io/abc-dataset/' },
      { name: 'NEU Metal Surface Defect Database', tag: 'Industrial Vision', desc: 'Hot-rolled steel strip surface defect inspection images across six manufacturing defect classes.', url: 'http://faculty.neu.edu.cn/songkc/en/neu_surface_defect_database.html' },
      { name: 'DeepCFD / 2D Flow Past Cylinders', tag: 'CFD & SciML', desc: 'Laminar Navier-Stokes velocity and pressure fields around arbitrary 2D obstacle geometries.', url: 'https://github.com/cmudrc/FlowDataGeneration' },
      { name: 'California Housing Regression Dataset', tag: 'Tabular ML', desc: 'Classic multivariable regression dataset for benchmarking feature scaling and ensemble models.', url: 'https://www.kaggle.com/datasets/camnugent/california-housing-prices' },
      { name: 'Kaggle Public Datasets Hub', tag: 'Global Catalog', desc: 'Searchable catalog of domain-specific tabular, sensor, vision, and NLP datasets.', url: 'https://www.kaggle.com/datasets' },
      { name: 'Google Dataset Search', tag: 'Academic Index', desc: 'Cross-repository academic dataset search engine indexing university and research archives.', url: 'https://datasetsearch.research.google.com/' },
      { name: 'UCI Machine Learning Repository', tag: 'Classic Benchmarks', desc: 'Curated historical benchmark datasets maintained by UC Irvine.', url: 'https://archive.ics.uci.edu/' },
    ],
  },
  matlab: {
    title: 'MATLAB, Simulink & Engineering Hub',
    subtitle: '// DIRECT LINKS TO MATHWORKS ONRAMPS & TOOLBOXES',
    items: [
      { name: 'MATLAB Machine Learning Onramp', tag: 'Self-Paced', desc: 'Interactive browser-based course introducing classification and regression workflows in MATLAB.', url: 'https://matlabacademy.mathworks.com/details/machine-learning-onramp/machinelearning' },
      { name: 'MATLAB Deep Learning Onramp', tag: 'Self-Paced', desc: 'Hands-on interactive MATLAB tutorial for designing and training deep neural networks.', url: 'https://matlabacademy.mathworks.com/details/deep-learning-onramp/deeplearning' },
      { name: 'MATLAB Reinforcement Learning Onramp', tag: 'Self-Paced', desc: 'Train reinforcement learning agents interactively on control environments inside MATLAB.', url: 'https://matlabacademy.mathworks.com/details/reinforcement-learning-onramp/reinforcementlearning' },
      { name: 'Predictive Maintenance Toolbox', tag: 'Condition Monitoring', desc: 'Spectral kurtosis, envelope spectrum features, and RUL estimation for rotating machinery.', url: 'https://www.mathworks.com/products/predictive-maintenance.html' },
      { name: 'Classification & Regression Learner Apps', tag: 'Interactive GUI', desc: 'Visually train, compare, cross-validate, and export classical ML models interactively.', url: 'https://www.mathworks.com/help/stats/classificationlearner-app.html' },
      { name: 'Deep Learning Toolbox (incl. PINN Support)', tag: 'SciML & PINNs', desc: 'Design CNNs, LSTMs, Transformers, and Physics-Informed Neural Networks inside MATLAB.', url: 'https://www.mathworks.com/products/deep-learning.html' },
      { name: 'Simulink + Reinforcement Learning', tag: 'Digital Twins', desc: 'Train PPO, DDPG, and SAC policies directly inside Simulink mechanical plant models.', url: 'https://www.mathworks.com/products/reinforcement-learning.html' },
    ],
  },
  playlists: {
    title: 'Curated Video Lectures & Playlists',
    subtitle: '// DIRECT YOUTUBE PLAYLISTS IN SCIML, CONTROL & DEEP LEARNING',
    items: [
      { name: 'Prof. Steve Brunton: Physics-Informed Machine Learning', tag: 'SciML Gold Standard', desc: 'Embedding physical conservation laws and PDE residuals directly into neural architectures.', url: 'https://www.youtube.com/playlist?list=PLMrJAkhIeNNQ0BaKuBKY43k4xMo6NSbBa' },
      { name: 'Prof. Steve Brunton: Data-Driven Control Playlist', tag: 'Control Systems', desc: 'Modern control, Kalman filtering, LQR, system identification, and RL for dynamical systems.', url: 'https://www.youtube.com/playlist?list=PLMrJAkhIeNNQkv98vuPjO2X2qJO_UPeWR' },
      { name: 'Prof. Steve Brunton: Dynamical Systems with ML', tag: 'CFD & ROMs', desc: 'SVD, Dynamic Mode Decomposition (DMD), and SINDy reduced-order modeling lectures.', url: 'https://www.youtube.com/playlist?list=PLMrJAkhIeNNR6DzT17-MM1GHLkuYVjhyt' },
      { name: 'StatQuest with Josh Starmer: ML Full Playlist', tag: 'Intuitive Math', desc: 'Step-by-step visual lectures on Linear Regression, XGBoost, SVM, PCA & Evaluation metrics.', url: 'https://www.youtube.com/playlist?list=PLblh5JKOoLUICTaGLRoHQDuF_7q2GfuJF' },
      { name: 'MIT 6.S191: Introduction to Deep Learning', tag: 'MIT Official', desc: 'Complete MIT lecture series on neural networks, computer vision, generative AI & RL.', url: 'https://www.youtube.com/playlist?list=PLtBw6njkvG-QjxupXfA_fWpB0OoxsP5eO' },
    ],
  },
};

export const RESOURCE_CARD_PILLARS = [
  {
    key: 'courses',
    badge: 'MIT • STANFORD • NPTEL • FAST.AI',
    title: 'Courses & Certifications',
    description:
      'University-grade courses from MIT, Stanford, NPTEL, and Fast.ai covering linear algebra, classical ML, deep learning, RL, and Physics-Informed Neural Networks.',
    ctaLabel: 'View All 20 Courses & Platforms',
    tone: 'accent',
    quickLinks: [
      { label: 'MIT 18.06', url: 'https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/' },
      { label: 'Stanford CS229', url: 'https://see.stanford.edu/Course/CS229' },
      { label: 'Fast.ai', url: 'https://course.fast.ai/' },
      { label: 'DeepXDE PINNs', url: 'https://deepxde.readthedocs.io/' },
    ],
  },
  {
    key: 'datasets',
    badge: 'UCI • NASA RUL • CWRU • ABC CAD',
    title: 'Datasets Directory',
    description:
      'Curated mechanical engineering datasets spanning aerodynamics (UCI Airfoil), prognostics (NASA C-MAPSS), vibration (CWRU Bearing), surface defects, and 3D CAD meshes.',
    ctaLabel: 'Browse All 10 Dataset Links',
    tone: 'warm',
    quickLinks: [
      { label: 'NASA C-MAPSS', url: 'https://www.kaggle.com/datasets/bishals098/nasa-turbofan-engine-degradation-simulation' },
      { label: 'CWRU Bearing', url: 'https://engineering.case.edu/bearingdatacenter' },
      { label: 'UCI Airfoil', url: 'https://archive.ics.uci.edu/dataset/291/airfoil+self+noise' },
      { label: 'ABC 3D CAD', url: 'https://deep-geometry.github.io/abc-dataset/' },
    ],
  },
  {
    key: 'matlab',
    badge: 'SIMULINK • DIGITAL TWINS • RL',
    title: 'MATLAB & Engineering Tools',
    description:
      'Interactive MathWorks Onramps, Simulink reinforcement learning workflows, and specialized toolboxes for Predictive Maintenance, PINNs, and Digital Twins.',
    ctaLabel: 'Open All 7 MATLAB Resources',
    tone: 'emerald',
    quickLinks: [
      { label: 'ML Onramp', url: 'https://matlabacademy.mathworks.com/details/machine-learning-onramp/machinelearning' },
      { label: 'Deep Learning Onramp', url: 'https://matlabacademy.mathworks.com/details/deep-learning-onramp/deeplearning' },
      { label: 'RL Onramp', url: 'https://matlabacademy.mathworks.com/details/reinforcement-learning-onramp/reinforcementlearning' },
      { label: 'Predictive Maint.', url: 'https://www.mathworks.com/products/predictive-maintenance.html' },
    ],
  },
  {
    key: 'playlists',
    badge: 'STEVE BRUNTON • STATQUEST • MIT',
    title: 'Video Lectures, Playlists & Notes',
    description:
      "Curated YouTube playlists including Prof. Steve Brunton's SciML & Control series, StatQuest visual breakdowns, MIT 6.S191, and our ML_Algorithms PDF archive.",
    ctaLabel: 'Open All Playlists & PDF Notes',
    tone: 'purple',
    quickLinks: [
      { label: 'StatQuest ML', url: 'https://www.youtube.com/playlist?list=PLblh5JKOoLUICTaGLRoHQDuF_7q2GfuJF' },
      { label: 'MIT 6.S191', url: 'https://www.youtube.com/playlist?list=PLtBw6njkvG-QjxupXfA_fWpB0OoxsP5eO' },
      { label: 'Physics-Informed ML', url: 'https://www.youtube.com/playlist?list=PLMrJAkhIeNNQ0BaKuBKY43k4xMo6NSbBa' },
      { label: 'ML_Algorithms PDF', url: 'https://drive.google.com/file/d/1lgj781DbB4UjQEEDiwX7iwgAyywxKb3g/view' },
    ],
  },
];
