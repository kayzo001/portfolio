import type { Project } from "@/types/portfolio";

/** Images hosted in the project repositories on GitHub. */
const gh = (repo: string, path: string) => `https://raw.githubusercontent.com/kayzo001/${repo}/HEAD/${path}`;

/**
 * Projects shown in the Projects app (content taken from each repo's README).
 * Categories and technology filters are derived from this list.
 * Local images can go in /public/projects/<slug>/ and be referenced as "/projects/<slug>/…".
 */
export const projects: Project[] = [
  {
    slug: "teyvat-lorekeeper",
    title: "Teyvat Lorekeeper",
    category: "LLMs & RAG",
    description:
      "Local RAG assistant that answers Genshin Impact lore questions from the Fandom wiki with numbered citations — and refuses when the wiki doesn't cover it. Runs fully offline, no paid APIs.",
    thumbnail: gh("teyvat-lorekeeper", "docs/eval_chart.png"),
    technologies: ["Python", "RAG", "BM25", "ChromaDB", "bge-small", "Cross-encoder", "Ollama", "Qwen 3.5 4B", "FastAPI", "Docker", "pytest"],
    problem:
      "Answer free-form lore questions ('why did Zhongli fake his own death?') using only a 3,520-page wiki, with every claim traceable to a source and an honest refusal when the answer isn't there — on a laptop CPU.",
    methodology:
      "Ingestion pulls lore pages through the MediaWiki API, cleans wikitext and chunks one section per chunk. Each question runs BM25 and dense search (top 20 each), fuses them with reciprocal rank fusion and optionally reranks with a cross-encoder. The top 5 chunks are numbered and the model must cite each claim as [n] or answer with a fixed refusal sentence. Answers stream to a web UI and a CLI. Built with plain Python modules (no LangChain / LlamaIndex), with pytest, ruff and GitHub Actions CI.",
    dataset: "Genshin Impact Fandom wiki: 3,520 lore pages (characters, Archons, nations, factions, events) → 21,958 chunks. Evaluated on a hand-built set of 43 questions (38 answerable, 5 unanswerable).",
    architecture:
      "Hybrid retrieval: BM25 + BAAI/bge-small-en-v1.5 embeddings in ChromaDB, RRF fusion, optional ms-marco-MiniLM cross-encoder reranker → qwen3.5:4b served by Ollama → FastAPI /ask endpoint with streaming and per-IP rate limiting.",
    results: [
      "Hybrid retrieval: Recall@5 0.97 (37 of 38 questions), MRR 0.86 at ~80 ms p50; reranking lifts MRR to 0.90 at ~0.8 s per query",
      "qwen3.5:4b: 82% answer hit rate and 89% correct citations, vs 55% / 37% for llama3.2:3b",
      "Key lesson: a small model can't be prompted out of a retrieval gap — fixing corpus coverage fixed the wrong answers",
    ],
    screenshots: [gh("teyvat-lorekeeper", "docs/eval_chart.png")],
    links: { github: "https://github.com/kayzo001/teyvat-lorekeeper" },
  },
  {
    slug: "spatialforge",
    title: "SpatialForge",
    category: "Computer Vision",
    description:
      "Open-source web workbench that turns 20–150 ordinary photos into an explorable 3D scene: camera poses, sparse point cloud and optional 3D Gaussian Splatting, viewed in the browser.",
    thumbnail: gh("spatialforge", "assets/screenshot_viewer_frustums.png"),
    technologies: ["Python", "COLMAP", "Structure-from-Motion", "Gaussian Splatting", "Nerfstudio", "Open3D", "FastAPI", "SQLite", "React", "TypeScript", "Three.js", "pytest"],
    problem:
      "Make multi-view 3D reconstruction — the geometric backbone of digital twins, AR/VR and NeRF/GS research — usable through a clean API and UI, laptop-first: the whole geometric pipeline runs on CPU, with GPU training optional.",
    methodology:
      "Uploaded images are validated (blur via Laplacian variance, darkness, perceptual-hash duplicates) and preprocessed. COLMAP extracts SIFT features, matches them and runs incremental mapping with bundle adjustment. The binary sparse model is parsed in pure Python, poses are converted from OpenCV to OpenGL conventions, and the point cloud is cleaned (outlier removal, voxel downsampling). Splatfacto trains a Gaussian Splatting scene on GPU or Colab, evaluated with PSNR / SSIM / LPIPS — reported as 'Not available' rather than invented when a stage didn't run.",
    dataset: "Your own photos, or a license-clean synthetic dataset with ground-truth camera poses used for integration testing.",
    architecture:
      "React + TypeScript + React Three Fiber frontend ↔ FastAPI backend (REST + server-sent events, single-worker job queue, SQLite) → pipeline: validation → preprocessing → COLMAP SfM → point processing → Splatfacto → evaluation. Viewer renders point clouds, camera frustums and anisotropic splats.",
    results: [
      "Reconstructed camera poses match ground truth after 7-DoF similarity alignment (integration test with real COLMAP)",
      "Supports COLMAP 3.x and 4.x, including the 4.x binary format change",
      "61 unit tests plus end-to-end integration tests in CI",
    ],
    screenshots: [
      gh("spatialforge", "assets/screenshot_viewer_frustums.png"),
      gh("spatialforge", "assets/screenshot_viewer_refined.png"),
      gh("spatialforge", "assets/screenshot_analytics.png"),
    ],
    links: { github: "https://github.com/kayzo001/spatialforge" },
  },
  {
    slug: "lol-match-predictor",
    title: "LoL Esports Win Predictor",
    category: "Machine Learning",
    year: "2025–2026",
    description:
      "Team project (Master's ML module): predicting the winner of a professional League of Legends game from its state at 15 minutes, deployed as a Flask web app. ~77% accuracy.",
    technologies: ["Python", "scikit-learn", "XGBoost", "Pandas", "Ensemble learning", "Flask"],
    problem:
      "At 15 minutes a pro game is about a third done. How much of the outcome is already decided by gold, experience, objectives and the champion draft — and which signals matter most?",
    methodology:
      "Full ML workflow: cleaning, feature engineering, EDA, benchmarking, tuning and ensembling. Features describe the 15-minute state (gold and XP difference, turret plates, KDA, first objectives, side, draft advantage). Champion win rates are computed on the training split only to avoid target leakage. Every model sits in a scikit-learn Pipeline with a RobustScaler; Random Forest and Logistic Regression are tuned with GridSearchCV, XGBoost with RandomizedSearchCV.",
    dataset: "Oracle's Elixir 2024 professional match data: 12,276 rows × 115 columns, filtered to 1,672 team rows with complete 15-minute statistics; balanced win / loss target.",
    architecture:
      "Soft-voting ensemble of tuned Random Forest, XGBoost and Logistic Regression (a stacking variant was also tested), served by a Flask app that rebuilds the same features from the 15-minute game state and returns Victory / Defeat with a probability.",
    results: [
      "Soft-voting ensemble: 77.6% test accuracy, 77.1% ± 3.2% 5-fold cross-validated",
      "Stacking classifier: 77.9% test accuracy",
      "Most important signals: gold difference, experience difference and draft advantage",
      "Teams behind in gold at 15 minutes still won 26.5% of games",
    ],
    links: { github: "https://github.com/kayzo001/league-of-legends-e-sports-game-predictor" },
  },
];
