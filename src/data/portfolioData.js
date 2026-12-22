export const PROFILE = {
  name: 'S Madhulika',
  location: 'Bengaluru, India',
  availability: 'Open to AI / ML Engineering Internships & Research Collaborations',
  email: 'madhulikas1012@gmail.com',
  github: 'https://github.com/Madhulika-0101',
  githubRepos: 'https://github.com/Madhulika-0101?tab=repositories',
  linkedin: 'https://www.linkedin.com/in/s-madhulika/',
  subheadline:
    'B.Tech student in Artificial Intelligence & Data Science at Amrita Vishwa Vidyapeetham, Bengaluru. I engineer and evaluate end-to-end AI systems spanning LLMs, multilingual speech, computer vision, geospatial ML, RF/audio signals, and distributed Spark pipelines—grounded in peer-reviewed research.',
}

export const ENGINEERING_PRINCIPLES = [
  {
    num: '01',
    title: 'Test and measure first',
    detail:
      'Compare multiple models fairly, prevent data leakage, and report honestly what works—and what doesn’t.',
  },
  {
    num: '02',
    title: 'Built for real-world limits',
    detail:
      'Design around practical constraints like latency, limited GPU memory, concurrent users, and cloud costs.',
  },
  {
    num: '03',
    title: 'From research to working apps',
    detail:
      'Turn ideas and research papers into clean, reproducible pipelines, APIs, and usable interfaces.',
  },
]

export const CURRENTLY_EXPLORING = [
  'Agentic Reasoning',
  'Edge Inference',
  'Multimodal Speech & Vision',
  'Geospatial ML',
]

export const PROJECT_CATEGORIES = [
  'All',
  'Agentic & Speech AI',
  'Vision & Edge HPC',
  'Geospatial & Big Data',
  'Signals & Security',
]

export const PROJECT_LANGUAGES = ['All', 'Python', 'JavaScript', 'SQL', 'C++', 'Dart']

export const PROJECTS = [
  {
    id: 'er-sahayak',
    index: '01',
    title: 'ER-Sahayak: Multilingual Emergency Room Triage & Bed Orchestration',
    shortTitle: 'ER-Sahayak',
    date: 'Nov 2026',
    category: 'Agentic & Speech AI',
    languages: ['Python', 'SQL', 'Dart'],
    summary:
      'Multilingual clinical intake and emergency bed orchestration platform converting spoken patient input across 5 Indian languages into structured clinical records and contention-safe bed assignments.',
    metrics: [
      { label: 'Wait-Time Drop', value: '−52.7%', sub: '62.1 → 29.4 min' },
      { label: 'Concurrency', value: '0', sub: 'Double-bookings (50 reqs)' },
      { label: 'Languages', value: '5', sub: 'Indian speech-to-text' },
    ],
    tech: [
      'Python',
      'FastAPI',
      'Sarvam AI (saaras:v4)',
      'Whisper',
      'Gemini 2.5 Flash',
      'SQLite WAL',
      'SQLAlchemy',
      'Flutter',
      'WebSockets',
      'JWT',
    ],
    githubUrl: 'https://github.com/Madhulika-0101?tab=repositories',
    isPrivate: true,
    problem:
      'Emergency rooms in multilingual settings suffer from slow manual triage documentation, missed red-flag symptoms, and race conditions when allocating scarce ICU and general ward beds under surge load.',
    architecture: [
      {
        stage: '01 · Multilingual ASR',
        detail: 'Sarvam AI (saaras:v4) + Whisper transcribe spoken intake across 5 Indian languages.',
      },
      {
        stage: '02 · Clinical Extraction',
        detail: 'Gemini 2.5 Flash extracts structured vitals & symptoms alongside offline regex red-flag triggers.',
      },
      {
        stage: '03 · Bed Orchestrator',
        detail: 'FastAPI + SQLite WAL manages 55 beds via general-first, emergency, and overflow routing.',
      },
      {
        stage: '04 · Live Dispatch UI',
        detail: 'Earliest-deadline scheduling with 10-minute hold expiry synced to Flutter via WebSockets & JWT.',
      },
    ],
    highlights: [
      'Combined cloud LLM structured extraction (Gemini 2.5 Flash) with deterministic offline regex red-flag alerts for safety-critical resilience.',
      'Engineered an atomic SQLite WAL + SQLAlchemy bed allocation state machine supporting 55 beds across general, emergency, and overflow tiers.',
      'Verified zero double-bookings across 50 concurrent allocation requests while cutting simulated critical patient wait times by 52.7% (62.1 to 29.4 min).',
    ],
  },
  {
    id: 'speech-stress-monitoring',
    index: '02',
    title: 'Agentic Real-Time Speech-Based Stress & Cognitive Load Monitoring',
    shortTitle: 'Agentic Speech Stress Monitor',
    date: 'Jun 2026',
    category: 'Agentic & Speech AI',
    languages: ['Python'],
    summary:
      'Four-agent real-time speech analytics pipeline unifying a fine-tuned Wav2Vec2 emotion classifier, Whisper ASR, acoustic biomarkers, and locally deployed Llama 3.1 8B with ONNX Runtime acceleration.',
    metrics: [
      { label: 'Emotion Accuracy', value: '87.2%', sub: 'RAVDESS · TESS · SAVEE' },
      { label: 'Architecture', value: '4 Agents', sub: 'Acoustic + Lexical + LLM' },
      { label: 'Inference', value: 'ONNX', sub: 'Local Llama 3.1 8B' },
    ],
    tech: [
      'Python',
      'PyTorch',
      'Hugging Face Transformers',
      'Wav2Vec2',
      'Llama 3.1 8B',
      'ONNX Runtime',
      'Whisper',
      'librosa',
      'Streamlit',
    ],
    githubUrl:
      'https://github.com/Madhulika-0101/Agentic-Stress-and-Cognitive-Load-Monitoring_Speech_Processing',
    problem:
      'Single-modality stress detectors miss contextual cues when relying solely on transcripts or raw audio, while cloud-only LLM pipelines introduce latency and privacy risks for continuous physiological monitoring.',
    architecture: [
      {
        stage: '01 · Audio Ingestion',
        detail: 'Real-time microphone stream segmentation and acoustic feature extraction via sounddevice & librosa.',
      },
      {
        stage: '02 · Speech Perception',
        detail: 'Fine-tuned Wav2Vec2 (ONNX Runtime) predicts vocal emotion while Whisper transcribes spoken context.',
      },
      {
        stage: '03 · Cognitive Reasoning',
        detail: 'Locally hosted Llama 3.1 8B synthesizes acoustic biomarkers, emotion probabilities, and transcript intent.',
      },
      {
        stage: '04 · Explainable Telemetry',
        detail: 'Four-agent orchestration surfaces context-aware stress indices and rationale in a live Streamlit dashboard.',
      },
    ],
    highlights: [
      'Consolidated and harmonized three benchmark speech corpora (RAVDESS, TESS, SAVEE) to fine-tune Wav2Vec2 to 87.2% classification accuracy.',
      'Exported and optimized perception inference through ONNX Runtime to sustain low-latency real-time audio processing.',
      'Integrated a local Llama 3.1 8B reasoning agent for privacy-preserving, explainable stress and cognitive-load assessments.',
    ],
  },
  {
    id: 'multi-agent-traffic',
    index: '03',
    title: 'Multi-Agent Traffic & Emergency Response Coordinator',
    shortTitle: 'Multi-Agent Traffic Coordinator',
    date: 'May 2026',
    category: 'Vision & Edge HPC',
    languages: ['Python', 'JavaScript'],
    publicationTag: 'IEEE TEMSMET ’26 (Forthcoming)',
    summary:
      'Edge-enabled decentralized traffic and ambulance dispatch system benchmarking four vision architectures (AccidentCNN, YOLOv8s, YOLOv11n, RT-DETR-L) coupled with signal-aware A* routing and Queue Dissipation Max Pressure control.',
    metrics: [
      { label: 'YOLOv11n mAP@0.5', value: '0.9013', sub: 'Recall 0.9118 · F1 0.8782' },
      { label: 'Edge Throughput', value: '238.9', sub: 'img/s (1.58× vs YOLOv8s)' },
      { label: 'Intersection Delay', value: '−23%', sub: 'At 20% probe penetration' },
    ],
    tech: [
      'Python',
      'PyTorch',
      'YOLOv11n',
      'YOLOv8s',
      'RT-DETR-L',
      'OpenCV',
      'FastAPI',
      'React',
      'WebSockets',
    ],
    githubUrl:
      'https://github.com/Madhulika-0101/Multi-Agentic-Traffic_and_Emergency-Response-Coordinator',
    problem:
      'Reactive call-based accident reporting and fixed-cycle traffic signals delay emergency vehicle dispatch and cascade localized collisions into urban gridlock.',
    architecture: [
      {
        stage: '01 · Perception Agent',
        detail: 'Fine-tuned PyTorch YOLOv11n detects collisions on CCTV streams and streams VP80 WebSocket visual proofs.',
      },
      {
        stage: '02 · Coordinator Agent',
        detail: 'Maintains global state across an 11×11 topological intersection graph and active emergency fleets.',
      },
      {
        stage: '03 · Signal-Aware A* Router',
        detail: 'Couples Euclidean heuristics with live intersection signal-pressure penalties for dynamic routing.',
      },
      {
        stage: '04 · QDMP Signal Agent',
        detail: 'Decentralized Queue Dissipation Max Pressure control with 60s ambulance pre-emption override.',
      },
    ],
    benchmark: {
      caption:
        'Test-set comparison on Roboflow Accident Detection dataset (3,250 images; 2-phase progressive fine-tuning)',
      columns: ['Model', 'mAP@0.5', 'mAP@0.5:0.95', 'Precision', 'Recall', 'F1 Score', 'Speed (img/s)'],
      rows: [
        { values: ['AccidentCNN', '—', '—', '0.6073', '0.7557', '0.6734', '573.79'], selected: false },
        { values: ['RT-DETR-L', '0.7907', '0.3982', '0.8823', '0.7549', '0.8136', '45.59'], selected: false },
        { values: ['YOLOv8s', '0.8809', '0.4660', '0.8637', '0.8977', '0.8804', '151.58'], selected: false },
        { values: ['YOLOv11n ★', '0.9013', '0.4782', '0.8469', '0.9118', '0.8782', '238.91'], selected: true },
      ],
    },
    highlights: [
      'Designed two-phase head warm-up and progressive unfreezing protocols across 4 architectures; selected YOLOv11n for highest mAP@0.5 (0.9013), peak recall (0.9118), and 238.91 img/s throughput.',
      'Replaced 100%-penetration queue sensors with Queue Dissipation Max Pressure (QDMP) operating on just 20% probe-vehicle data, cutting overall intersection delay by 23%.',
      'Built an asynchronous FastAPI + WebSocket simulation backend and React control dashboard enabling near-zero signal delay for dispatched ambulances.',
    ],
  },
  {
    id: 'deblurdet',
    index: '04',
    title: 'DeblurDet: Detection-Aware Motion Deblurring vs. Detector Adaptation',
    shortTitle: 'DeblurDet Empirical Study',
    date: 'Nov 2026',
    category: 'Vision & Edge HPC',
    languages: ['Python'],
    summary:
      'Controlled computer vision study investigating whether lightweight motion deblurring (NAFNet-16 + FFT + frozen-YOLO feature loss) rescues object detection—demonstrating empirically that adapting YOLOv8s directly to blur doubles recall (0.352 → 0.702).',
    metrics: [
      { label: 'Blur Recall Gain', value: '2.0×', sub: '0.352 → 0.702 (2 seeds)' },
      { label: 'mAP@0.5 Lift', value: '+0.127', sub: '0.257 → 0.384 on blur' },
      { label: 'VRAM Budget', value: '1.7 GiB', sub: 'FP16 · 115 ms @ 720p' },
    ],
    tech: [
      'Python',
      'PyTorch (FP16 AMP)',
      'NAFNet-16',
      'U-Net',
      'YOLOv8s / v8n / v8m',
      'OpenCV',
      'ONNX',
      'Streamlit',
      'uv',
    ],
    githubUrl:
      'https://github.com/Madhulika-0101/Detection-Aware-Motion-Deblurring-of-Smartphone-Images-for-Robust-Object-Detection',
    problem:
      'Smartphone motion blur severely degrades off-the-shelf object detection (dropping mAP@0.5 from 0.645 to 0.257). This study rigorously tests whether a small restoration front-end or direct detector adaptation is the right engineering choice under tight edge VRAM.',
    architecture: [
      {
        stage: '01 · Scene-Disjoint Pipeline',
        detail: 'Curated SloMoBlur blur–sharp pairs across 24 scenes with pixel-alignment diagnostics and YOLOv8m sharp pseudo-labels.',
      },
      {
        stage: '02 · Restoration Ablations',
        detail: 'Trained 9 NAFNet-16 / U-Net variants combining L1, FFT-amplitude loss, and frozen YOLOv8n feature-matching loss.',
      },
      {
        stage: '03 · Control Adaptation',
        detail: 'Fine-tuned YOLOv8s directly on blurred images (2 seeds) vs. sharp-trained control, evaluated across blur terciles.',
      },
      {
        stage: '04 · Robustness & Demo',
        detail: 'Verified gains under added noise (+0.114 mAP) and darkening (+0.125 mAP) with tiled FP16 inference and Streamlit UI.',
      },
    ],
    benchmark: {
      caption: '532 blurred test images across 4 unseen scenes (YOLOv8s evaluated against sharp-frame pseudo-labels)',
      columns: ['Method / Input', 'mAP@0.5', 'Recall', 'PSNR (dB)'],
      rows: [
        { values: ['Sharp Image (Upper Ref)', '0.645', '0.920', '—'], selected: false },
        { values: ['Blurred (No Restoration)', '0.257', '0.352', '25.97'], selected: false },
        { values: ['Unsharp Mask / Wiener', '0.238 / 0.219', '0.342 / 0.279', '24.15 / 21.98'], selected: false },
        { values: ['Small U-Net (L1)', '0.248', '0.356', '26.03'], selected: false },
        { values: ['DeblurDet (NAFNet-16 + FFT + Det)', '0.256', '0.356', '26.03'], selected: false },
        { values: ['YOLOv8s Fine-Tuned on Blur ★', '0.384', '0.702', '—'], selected: true },
      ],
    },
    highlights: [
      'Diagnosed why all 9 lightweight restoration models plateaued within +0.06 dB PSNR via pixel-alignment checks and temporal-ambiguity analysis instead of cherry-picking results.',
      'Proved that adapting YOLOv8s directly to blurred frames doubles detection recall (0.352 → 0.702) and raises mAP@0.5 from 0.257 to 0.384 reproducibly across two seeds.',
      'Engineered an end-to-end reproducible CLI + Streamlit demo fitting inside 1.1–1.7 GiB VRAM with 115 ms FP16 720p restoration latency.',
    ],
  },
  {
    id: 'aws-image-deblurring',
    index: '05',
    title: 'Cloud-Based High-Performance Image Deblurring on AWS',
    shortTitle: 'AWS HPC Image Deblurring',
    date: 'Oct 2026',
    category: 'Vision & Edge HPC',
    languages: ['Python', 'C++', 'JavaScript'],
    summary:
      'Decoupled AWS EC2 cloud platform and hybrid MPI–OpenMP/C++17 HPC worker accelerating NAFNet deep image deblurring by 2.19× while keeping control-plane API memory under ~49 MB and idle cloud cost at zero.',
    metrics: [
      { label: 'NAFNet Speedup', value: '2.19×', sub: 'Hybrid MPI–OpenMP + C++17' },
      { label: 'API Footprint', value: '~49 MB', sub: 'AWS EC2 t3.small' },
      { label: 'Verification', value: '67 Tests', sub: '6-stage atomic deploy' },
    ],
    tech: [
      'AWS EC2 & EBS',
      'AWS CLI',
      'Nginx',
      'FastAPI',
      'React',
      'PyTorch (NAFNet)',
      'MPI',
      'OpenMP',
      'C++17',
      'pybind11',
    ],
    githubUrl:
      'https://github.com/Madhulika-0101/Cloud-Based-High-Performance-Image-Deblurring-Using-Hybrid-MPI-OpenMP-Parallelism',
    problem:
      'Hosting GPU/HPC-heavy vision restoration models directly on always-on cloud instances incurs steep idle costs, while unoptimized Python inference bottlenecks high-resolution image restoration.',
    architecture: [
      {
        stage: '01 · Lightweight Control Plane',
        detail: 'AWS EC2 (t3.small) runs Nginx, React SPA, and a ~49 MB RAM FastAPI service behind restricted Security Groups.',
      },
      {
        stage: '02 · Async Worker Bridge',
        detail: 'Decoupled remote HPC worker connects via HTTP heartbeats, job polling, and efficient binary payload transfer.',
      },
      {
        stage: '03 · Native HPC Acceleration',
        detail: 'Custom C++17 kernels exposed via pybind11 combine MPI + OpenMP to accelerate NAFNet restoration by 2.19×.',
      },
      {
        stage: '04 · Zero-Idle DevOps',
        detail: 'Automated 6-stage deployment with atomic rollback, on-demand lifecycle scripts, and AWS CLI billing audits.',
      },
    ],
    highlights: [
      'Accelerated NAFNet deep image deblurring inference by 2.19× using hybrid MPI–OpenMP parallelism and custom C++17 kernels bound via pybind11.',
      'Engineered a security-hardened 6-stage EC2 deployment pipeline with atomic rollback, least-privilege Security Groups, and 67 automated tests.',
      'Eliminated idle cloud spend via on-demand EC2 start/stop lifecycle automation and scripted AWS CLI billing audits.',
    ],
  },
  {
    id: 'spark-plant-phenology',
    index: '06',
    title: 'Apache Spark Spatio-Temporal Analytics of NEON Plant Phenology',
    shortTitle: 'Spark NEON Phenology Pipeline',
    date: 'Sep 2026',
    category: 'Geospatial & Big Data',
    languages: ['Python', 'SQL'],
    summary:
      'Distributed PySpark ETL and forecasting benchmark over 19,640 NEON ecological CSV files across 47 sites—resolving a 58× metadata join fan-out and evaluating 10 statistical, ML, and deep learning forecasters.',
    metrics: [
      { label: 'Joined Dataset', value: '357.6M', sub: '→ 6.17M distinct obs.' },
      { label: 'Fan-Out Fixed', value: '58×', sub: '419 Parquet partitions' },
      { label: 'Best Forecaster', value: 'R² 0.776', sub: 'RMSE 0.0315 (RF)' },
    ],
    tech: [
      'Apache Spark',
      'PySpark',
      'Spark SQL',
      'Parquet',
      'PyArrow',
      'Scikit-learn',
      'PyTorch',
      'statsmodels',
      'Plotly',
      'Streamlit',
    ],
    githubUrl:
      'https://github.com/Madhulika-0101/Apache-Spark-Based-Spatio-Temporal-Analytics-of-Plant-Phenology-Across-Diverse-Climate-Regions',
    problem:
      'Multi-site ecological observation archives suffer from massive metadata join explosions, unobserved-vs-zero ambiguity, and silent data leakage during temporal forecasting.',
    architecture: [
      {
        stage: '01 · Distributed Ingestion',
        detail: 'PySpark ingests and profiles 19,640 raw NEON CSV files across 47 sites into Hive-partitioned Parquet (year/siteID).',
      },
      {
        stage: '02 · 10-Step Data Quality',
        detail: 'Per-partition key de-duplication (bounded at ~1.9M rows/shard) resolves a 58× fan-out to recover 6.17M true observations.',
      },
      {
        stage: '03 · Temporal Framing',
        detail: 'Constructs 4,882 site-weeks treating unobserved periods as missing rather than zero, guarded by leakage tests.',
      },
      {
        stage: '04 · 10-Model Benchmark',
        detail: 'Rolling-origin retraining & run manifests evaluate 10 statistical, ML, and DL models served interactively in Streamlit.',
      },
    ],
    highlights: [
      'Persisted 357.6M joined rows as Snappy-compressed Parquet partitioned by year and siteID (419 partitions), then resolved a 58× join fan-out down to 6.17M verified observations.',
      'Enforced strict scientific reproducibility through automated leakage checks, rolling-origin retraining splits, and immutable run manifests.',
      'Benchmarked 10 statistical, classical ML, and deep learning forecasters on 94 shared evaluation points (top model: Random Forest with R² = 0.776 / RMSE = 0.0315).',
    ],
  },
  {
    id: 'bandipur-wildfire-ml',
    index: '07',
    title: 'Forest Fire Burned Area Detection & Severity Mapping (Bandipur)',
    shortTitle: 'Bandipur Wildfire Geospatial ML',
    date: 'Dec 2026',
    category: 'Geospatial & Big Data',
    languages: ['Python'],
    publicationTag: 'India Space Academy Internship',
    summary:
      'Multi-temporal Sentinel-2 Level-2A machine learning pipeline separating true tropical wildfire scars from dry-deciduous leaf-shedding false positives across Bandipur Tiger Reserve (404.97 km²), verified against NASA FIRMS VIIRS & MODIS detections.',
    metrics: [
      { label: 'Burned Precision', value: '98.84%', sub: 'ROC-AUC 0.9530 · κ 0.70' },
      { label: 'False Alarms Cut', value: '−100.9 km²', sub: 'vs. USGS dNBR baseline' },
      { label: 'NASA FIRMS Match', value: '99 / 100', sub: 'VIIRS · 37/37 MODIS' },
    ],
    tech: [
      'Python',
      'Sentinel-2 L2A',
      'Dynamic World',
      'NASA FIRMS (VIIRS/MODIS)',
      'Scikit-learn (Random Forest)',
      'Rasterio',
      'GeoPandas',
      'Spatial-Block CV',
    ],
    githubUrl: 'https://github.com/Madhulika-0101?tab=repositories',
    isPrivate: true,
    problem:
      'In tropical dry-deciduous forests like Bandipur, natural pre-monsoon leaf shedding causes conventional univariate dNBR thresholding (>= 0.10) to misclassify 25.96% of unburned forest far from any fire as burned.',
    architecture: [
      {
        stage: '01 · Pre-Fire Masking',
        detail: 'Uses post-monsoon 2018 Dynamic World pre-fire forest mask to eliminate post-fire LULC target leakage.',
      },
      {
        stage: '02 · 23 Sentinel-2 Features',
        detail: 'Extracts multi-temporal SWIR/NIR bands and spectral indices (dNBR, dNDMI, NBR2) aligned to a 20 m common grid.',
      },
      {
        stage: '03 · Spatial-Block CV',
        detail: 'Partitions 800 stratified samples across 178 disjoint 2 km × 2 km blocks (1,066 m median separation) for zero spatial leakage.',
      },
      {
        stage: '04 · FIRMS Validation & PFI',
        detail: 'Validates vectorized burn perimeters against 100 VIIRS + 37 MODIS active fires and diagnoses collinearity via MDI vs. PFI.',
      },
    ],
    benchmark: {
      caption: 'Held-out spatial-block test evaluation across Bandipur Tiger Reserve (240 points across 53 unseen 2×2 km blocks)',
      columns: ['Method', 'Test OA', 'Precision', 'Recall', 'Cohen’s κ', 'ROC-AUC', 'Mapped Area'],
      rows: [
        { values: ['dNBR Baseline (≥ 0.10)', '78.33%', '0.7285', '0.9167', '0.5667', '0.9376', '139.66 km²'], selected: false },
        { values: ['dNBR Dev-Tuned (≥ 0.15)', '82.92%', '0.8584', '0.8083', '0.6583', '0.9376', '70.90 km²'], selected: false },
        { values: ['Random Forest (Spatial-CV) ★', '85.00%', '0.9884', '0.7083', '0.7000', '0.9530', '40.53 km²'], selected: true },
      ],
    },
    highlights: [
      'Eliminated 100.86 km² of false USGS dNBR alarms caused by dry-forest leaf shedding while preserving 99.8% of High severity and 96.7% of Moderate-high severity burn cores.',
      'Designed zero-leakage 2 km × 2 km spatial-block cross-validation and reconciled MDI vs. Permutation Feature Importance (Spearman ρ = 0.5059) under SWIR collinearity.',
      'Cross-validated vectorized burn scars against 100 NASA FIRMS VIIRS 375 m (99/100 captured) and 37 MODIS 1 km (37/37 captured) wildfire detections.',
    ],
  },
  {
    id: 'bengaluru-uhi-ml',
    index: '08',
    title: 'Urban Heat Island & Land Surface Temperature Modelling (Bengaluru)',
    shortTitle: 'Bengaluru UHI & LST Modelling',
    date: 'Dec 2026',
    category: 'Geospatial & Big Data',
    languages: ['Python'],
    publicationTag: 'India Space Academy Internship',
    summary:
      'Spatial-block Random Forest regression over 4.99M Landsat-8 thermal pixels across Bengaluru Urban & Rural (4,487 km²), cross-validated against MODIS MOD11A1 to map extreme heat corridors vs. urban lake cooling sinks.',
    metrics: [
      { label: 'Spatial Test R²', value: '0.6973', sub: 'MAE 1.80 °C · RMSE 2.29 °C' },
      { label: 'MODIS Cross-Check', value: 'r = 0.817', sub: 'ubRMSE 1.56 °C (n=4,380)' },
      { label: 'Scene Scale', value: '4.99M px', sub: '4,487 km² @ 30 m grid' },
    ],
    tech: [
      'Python',
      'Landsat-8 C2 L2',
      'MODIS MOD11A1',
      'SRTM Topography',
      'Scikit-learn (Random Forest)',
      'Rasterio',
      'GeoPandas',
      'Spatial-Block CV',
    ],
    githubUrl: 'https://github.com/Madhulika-0101?tab=repositories',
    isPrivate: true,
    problem:
      'Estimating daytime Urban Heat Island intensity in semi-arid Indian metros is easily distorted by bare post-harvest rural soils and spatial autocorrelation between nearby satellite pixels.',
    architecture: [
      {
        stage: '01 · Landsat-8 Thermal Prep',
        detail: 'Processes cloud-free (0.00%) Landsat-8 C2 L2 imagery across Bengaluru Urban & Rural (4,487.47 km² at 30 m resolution).',
      },
      {
        stage: '02 · Collinearity Control',
        detail: 'Audits 13 optical, spectral-index, and SRTM topographic predictors—catching exact r(NDBI, NDMI) = −1.0000 collinearity.',
      },
      {
        stage: '03 · 5 km Spatial-Block RF',
        detail: 'Trains spatial-CV tuned Random Forest (300 trees) across 216 disjoint 5 km × 5 km blocks with >= 120 m sampling stride.',
      },
      {
        stage: '04 · Multi-Sensor Validation',
        detail: 'Runs windowed full-scene inference over 4.99M pixels and cross-validates against MODIS MOD11A1 (n = 4,380 matched 1 km cells).',
      },
    ],
    benchmark: {
      caption: 'Held-out 30% spatial-block test set (2,392 points across 65 unseen 5×5 km blocks) & multi-sensor MODIS check',
      columns: ['Benchmark', 'Features', 'R²', 'MAE (°C)', 'RMSE (°C)', 'MBE (°C)'],
      rows: [
        { values: ['RF Core (Default, 100 trees)', '13', '0.6893', '1.8115', '2.3190', '+0.0295'], selected: false },
        { values: ['RF Core (Spatial-CV Tuned, 300 trees) ★', '13', '0.6973', '1.7989', '2.2890', '+0.0152'], selected: true },
        { values: ['RF Ablation (+ 6 One-Hot LULC)', '19', '0.7105', '1.7635', '2.2385', '+0.0008'], selected: false },
        { values: ['Full-Scene Windowed Inference (4.99M px)', '13', '—', '1.708', '2.176', '−0.094'], selected: false },
      ],
    },
    highlights: [
      'Uncovered why raw daytime Urban Core vs. rural soil comparison shows a −3.15 °C Surface Urban Cool Island (92.1% dry bare cropland), flipping to +0.78 °C Urban Core / +3.82 °C Peri-Urban SUHI against transpiring canopy.',
      'Mapped 72.82 km² of intra-urban extreme heat corridors (Peenya, Yelahanka, Whitefield, HAL/Marathahalli at 51.4–53.1 °C) vs. urban lakes cooling by −7.66 °C below built-up areas.',
      'Validated predictor stability via MDI vs. Permutation Feature Importance (Spearman ρ = 0.9011) and independent MODIS MOD11A1 cross-comparison (r = 0.8171).',
    ],
  },
  {
    id: 'rtl-sdr-signal-classification',
    index: '09',
    title: 'RTL-SDR Radio Signal Classification with ML & 1D CNN',
    shortTitle: 'RTL-SDR RF Classification',
    date: '2026',
    category: 'Signals & Security',
    languages: ['Python'],
    summary:
      'End-to-end spectrum sensing pipeline capturing live AM Broadcast, FM Broadcast, and VHF Airband Voice IQ streams via RTL-SDR hardware and GNU Radio, compressing 17,430 raw/spectral features via PCA and benchmarking 4 classifiers up to ~98% accuracy.',
    metrics: [
      { label: '1D CNN Accuracy', value: '97–98%', sub: 'AM · FM · VHF Airband' },
      { label: 'PCA Compression', value: '4096 → 136', sub: '95% variance retained' },
      { label: 'RF Dataset', value: '705', sub: 'Hardware IQ captures' },
    ],
    tech: [
      'Python',
      'RTL-SDR',
      'GNU Radio',
      'TensorFlow / Keras',
      '1D CNN',
      'Scikit-learn',
      'PCA',
      'SciPy',
      'NumPy',
      'Pandas',
    ],
    githubUrl: 'https://github.com/Madhulika-0101/rtl-sdr-signal-classification',
    problem:
      'Identifying radio modulation and broadcast classes directly from noisy, real-world software-defined radio captures requires handling high-dimensional IQ streams (17,430 raw + time/frequency features) without losing spectral discriminability.',
    architecture: [
      {
        stage: '01 · Hardware RF Capture',
        detail: 'RTL-SDR receiver + V-dipole antenna and 3 GNU Radio flowgraphs capture 705 IQ samples across AM, FM, and VHF Airband.',
      },
      {
        stage: '02 · Feature Extraction',
        detail: 'Builds a 705 × 17,430 matrix combining raw IQ samples, time-domain descriptors, frequency spectra, and statistics.',
      },
      {
        stage: '03 · PCA Compression',
        detail: 'Standardizes features and reduces 4,096 raw IQ dimensions down to 136 PCA components retaining 95% variance.',
      },
      {
        stage: '04 · 4-Model Benchmark',
        detail: 'Evaluates Logistic Regression, RBF-SVM, regularized MLP, and a Gaussian-augmented 1D CNN classifier.',
      },
    ],
    benchmark: {
      caption: 'Classification accuracy across 705 hardware-captured RF samples (274 AM · 270 FM · 161 Airband)',
      columns: ['Model', 'Architecture / Kernel', 'Test Accuracy'],
      rows: [
        { values: ['Logistic Regression', 'Linear baseline classifier', '~83%'], selected: false },
        { values: ['SVM', 'RBF kernel non-linear boundary', '~94%'], selected: false },
        { values: ['MLP', 'ReLU + Dropout + L2 regularization', '~96%'], selected: false },
        { values: ['1D CNN ★', 'Conv1D + BatchNorm + GAP + Gaussian aug', '~97–98%'], selected: true },
      ],
    },
    highlights: [
      'Built custom GNU Radio receiver flowgraphs on real RTL-SDR + V-dipole hardware to capture 705 live AM, FM, and VHF Airband Voice IQ recordings.',
      'Compressed 4,096 high-dimensional IQ features into 136 PCA components (95% variance retained), producing a compact 705 × 138 training representation.',
      'Demonstrated progressive accuracy gains across linear (~83%), RBF-SVM (~94%), MLP (~96%), and 1D CNN (~97–98%) models.',
    ],
  },
  {
    id: 'pqc-upi-banking',
    index: '10',
    title: 'Hybrid Quantum-Resistant Banking Rails (PQC-UPI)',
    shortTitle: 'PQC-UPI Quantum-Safe Rails',
    date: 'Nov 2026',
    category: 'Signals & Security',
    languages: ['Python', 'JavaScript'],
    summary:
      'Two-tier post-quantum payment architecture pairing NIST ML-DSA-44 and ML-KEM-512 at mobile ingress with a Qiskit Aer BB84 Quantum Key Distribution optical interbank settlement simulation.',
    metrics: [
      { label: 'Signing Speedup', value: '14.7×', sub: '0.215 ms vs 3.164 ms ECDSA' },
      { label: 'Optical QKD Sim', value: '1–120 km', sub: 'BB84 · 11% QBER cutoff' },
      { label: 'Standards', value: 'NIST PQC', sub: 'ML-DSA-44 · ML-KEM-512' },
    ],
    tech: [
      'Python',
      'Qiskit Aer',
      'liboqs',
      'ML-DSA-44',
      'ML-KEM-512',
      'AES-256-GCM',
      'FastAPI',
      'React',
      'Tailwind CSS',
      'Streamlit',
    ],
    githubUrl: 'https://github.com/Madhulika-0101?tab=repositories',
    isPrivate: true,
    problem:
      'Real-time digital payment rails relying on classical elliptic-curve cryptography are vulnerable to harvest-now-decrypt-later quantum adversaries across both mobile ingress and interbank settlement channels.',
    architecture: [
      {
        stage: '01 · Mobile PQC Ingress',
        detail: 'NIST ML-DSA-44 context-bound signatures, ML-KEM-512 key encapsulation, and a 60s nonce replay cache.',
      },
      {
        stage: '02 · BB84 Optical QKD Link',
        detail: 'Qiskit Aer models 1–120 km fiber attenuation (0.2 dB/km) and SPAD dark counts with an 11% QBER abort cutoff.',
      },
      {
        stage: '03 · Atomic Settlement',
        detail: 'AES-256-GCM authenticated settlement over FastAPI verified against MitM, replay, and eavesdropper (Eve) attacks.',
      },
      {
        stage: '04 · Dual Observability Portals',
        detail: 'React + Tailwind payment interface paired with a Streamlit quantum-channel telemetry and attack simulator.',
      },
    ],
    highlights: [
      'Achieved 14.7× faster transaction signing than classical ECDSA (0.215 ms vs. 3.164 ms) using liboqs NIST ML-DSA-44.',
      'Simulated realistic interbank BB84 QKD fiber physics (1–120 km, 0.2 dB/km loss, SPAD dark counts) in Qiskit Aer with automatic 11% QBER intrusion cutoff.',
      'Verified end-to-end cryptographic resilience against Man-in-the-Middle, replay, and quantum eavesdropping attack scenarios.',
    ],
  },
]

export const PUBLICATIONS = [
  {
    id: 'icesc-2025',
    year: '2025',
    status: 'Published · IEEE Xplore',
    published: true,
    paperUrl: 'https://ieeexplore.ieee.org/document/11212470',
    paperPlatform: 'IEEE Xplore',
    venue: 'IEEE ICESC 2025',
    venueFull: 'International Conference on Electronics and Sustainable Communication Systems',
    title:
      'AI-Driven Noise Classification and Adaptive Filtering: Comparative Performance of LMS, NLMS and RLS Algorithms in Digital Hearing Aids',
    abstract:
      'Fuses real-time environmental noise classification on UrbanSound8K (8,732 clips across 10 acoustic classes using 40-coefficient MFCCs and 128×128 mel-spectrograms) with MATLAB Simulink adaptive FIR filtering. Evaluated five classifiers—SVM led at 93% accuracy (AUC > 0.95) followed by MLP at 91%—dynamically routing stationary noise to LMS (+6.5 dB SNR), nonstationary noise to NLMS (+8.2 dB SNR), and transient spikes to RLS (+8.0 dB SNR).',
    keyMetrics: ['93% SVM Accuracy', '91% MLP Accuracy', '+8.2 dB NLMS SNR', 'UrbanSound8K · Simulink'],
    tags: ['Audio ML', 'Adaptive DSP', 'LMS / NLMS / RLS', 'SVM & MLP', 'Digital Hearing Aids'],
    bibtex: `@inproceedings{icesc2025aidriven,
  title     = {AI-Driven Noise Classification and Adaptive Filtering: Comparative Performance of LMS, NLMS and RLS Algorithms in Digital Hearing Aids},
  booktitle = {International Conference on Electronics and Sustainable Communication Systems (IEEE ICESC)},
  year      = {2025},
  url       = {https://ieeexplore.ieee.org/document/11212470}
}`,
  },
  {
    id: 'icmlde-2025',
    year: '2025',
    status: 'Published · ScienceDirect',
    published: true,
    paperUrl: 'https://www.sciencedirect.com/science/article/pii/S1877050926021502',
    paperPlatform: 'ScienceDirect',
    venue: 'ICMLDE 2025 · Procedia CS',
    venueFull: 'International Conference on Machine Learning and Data Engineering (Elsevier Procedia Computer Science)',
    title: 'Generative Models for the Inverse Design and Band Gap Prediction of Semiconductor Materials',
    abstract:
      'Develops a hybrid statistical generative framework modeling continuous semiconductor descriptors (0.5–3.5 eV band gaps, lattice constants) via 32-component Gaussian Mixture Models and categorical crystal/space-group attributes via Probability Mass Functions, synthesizing 5,000 physically consistent materials from Materials Project data. Benchmarked XGBoost (R² = 0.738, RMSE = 0.720, MAE = 0.374) against a regularized 4-layer DNN (R² = 0.735, RMSE = 0.755), confirming statistically significant superiority via paired t-test (t = −5.1684, p < 0.0001).',
    keyMetrics: ['5,000 Synthetic Materials', 'R² = 0.738 (XGBoost)', 'RMSE = 0.720 eV', 'p < 0.0001 (t-test)'],
    tags: ['Generative Models', 'GMM + PMF', 'XGBoost vs DNN', 'Materials Informatics', 'Inverse Design'],
    bibtex: `@article{icmlde2025generative,
  title     = {Generative Models for the Inverse Design and Band Gap Prediction of Semiconductor Materials},
  journal   = {Procedia Computer Science (ICMLDE 2025)},
  year      = {2025},
  publisher = {Elsevier},
  url       = {https://www.sciencedirect.com/science/article/pii/S1877050926021502}
}`,
  },
  {
    id: 'temsmet-2026',
    year: '2026',
    status: 'Camera-Ready · Not Yet Published',
    published: false,
    venue: 'IEEE TEMSMET 2026',
    venueFull:
      'International Conference on Technology, Engineering, Management for Societal Impact using Marketing, Entrepreneurship and Talent',
    title:
      'Edge-Enabled Multi-Agent Traffic Management System Using YOLO-Based Accident Detection and Adaptive Signal Control',
    abstract:
      'Transforms passive CCTV surveillance grids into decentralized intelligent nodes coupling edge-optimized vision models (AccidentCNN, YOLOv8s, YOLOv11n, RT-DETR-L) with signal-aware A* emergency vehicle routing and Queue Dissipation Max Pressure (QDMP) adaptive signal control. YOLOv11n reaches 0.9013 mAP@0.5 at 238.91 img/s while QDMP cuts overall intersection delay by 23% at only 20% probe-vehicle penetration.',
    keyMetrics: ['0.9013 mAP@0.5', '238.91 img/s', '−23% Signal Delay'],
    tags: ['Multi-Agent Systems', 'YOLOv11n', 'Edge Computer Vision', 'Adaptive Traffic Control'],
    relatedProjectId: 'multi-agent-traffic',
    bibtex: `@misc{temsmet2026edge,
  title = {Edge-Enabled Multi-Agent Traffic Management System Using YOLO-Based Accident Detection and Adaptive Signal Control},
  note  = {Camera-ready manuscript for IEEE TEMSMET 2026 (forthcoming)},
  year  = {2026}
}`,
  },
]

export const EDUCATION = {
  degree: 'B.Tech in Artificial Intelligence and Data Science',
  institution: 'Amrita School of Artificial Intelligence, Amrita Vishwa Vidyapeetham',
  location: 'Bengaluru, India',
  period: '2024 – Present',
  coursework: [
    'Deep Learning',
    'Speech Processing',
    'Introduction to AI & ML',
    'Advanced Data Structures & Algorithms',
    'Modelling, Simulation & Analysis',
    'Mathematics for Intelligent Systems I–IV',
    'Operating Systems',
    'Database Management Systems',
    'Introduction to Robotics & IoT',
    'Materials Informatics',
  ],
}

export const ACHIEVEMENTS = [
  {
    category: 'Hackathon',
    title: 'National Level Finalist — Novo Nordisk Confidential Industry Hackathon',
    period: 'Oct 2025',
    highlight: 'Top 6 of 50+ Teams Across India',
    detail:
      'Placed in the Top 6 among 50+ competing teams nationwide; collaborated in a five-member engineering team to build an on-premises LLM-powered prototype for confidential enterprise workflows.',
  },
  {
    category: 'Leadership',
    title: 'Treasurer — IEEE WIE (Women In Engineering) Club',
    period: 'Jul 2025 – Aug 2026',
    highlight: '1,000+ Student Participants',
    detail:
      'Served as club Treasurer at Amrita Vishwa Vidyapeetham, helping plan and execute technical talks, industry panel discussions, and campus-wide college events engaging over 1,000 students.',
  },
  {
    category: 'Athletics',
    title: 'South Zone Inter-University Badminton (Women) Championship',
    period: '18th – 21st October 2026',
    highlight: 'University Representative',
    detail:
      'Represented Amrita Vishwa Vidyapeetham at the South Zone Inter-University Badminton (Women) Championship 2026–27.',
  },
  {
    category: 'Academic',
    title: 'Academic Standing — B.Tech Artificial Intelligence & Data Science',
    period: '2024 – Present',
    highlight: '9.38 CGPA',
    detail: 'Consistently ranked among top academic performers in my department.',
  },
]

export const CERTIFICATIONS = [
  {
    title: 'Generative AI in Action',
    issuer: 'IBM SkillsBuild',
  },
  {
    title: 'Linux Administration: The Complete Linux Bootcamp',
    issuer: 'Udemy',
  },
]
