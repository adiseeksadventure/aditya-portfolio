export interface PublicationInterface {
  id: string;
  title: string;
  role: string;
  venue?: string;
  summary: string;
  highlights: string[];
  methods: string[];
  metrics: { label: string; value: string }[];
  // TODO: add a paper / DOI / arXiv link once available.
  link?: string;
}

export const publications: PublicationInterface[] = [
  {
    id: "aletheia",
    title: "Aletheia: AI-Powered Fake News Detector",
    role: "Co-Author",
    venue: "Research Publication",
    summary:
      "A confidence-aware fake-news detection system that fuses classical machine-learning classifiers with Dempster-Shafer evidence theory to produce trustworthy, well-calibrated predictions.",
    highlights: [
      "TF-IDF feature engineering over news text",
      "Sentiment analysis and topic modeling as auxiliary signals",
      "Dempster-Shafer Theory for confidence-aware prediction fusion",
      "Ensemble of SVM, Logistic Regression, and Random Forest classifiers",
    ],
    methods: [
      "NLP",
      "TF-IDF",
      "SVM",
      "Logistic Regression",
      "Random Forest",
      "Sentiment Analysis",
      "Topic Modeling",
      "Dempster-Shafer Theory",
    ],
    metrics: [
      { label: "Accuracy", value: "99%" },
      { label: "AUC", value: "0.999" },
    ],
  },
];

export const featuredPublication = publications[0];
