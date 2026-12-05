type Project = {
  slug: string;
  title: string;
  category: string;
  question: string;
  description: string;
  repository: string;
  tools: string[];
  approach: string[];
  result: string;
  scope: string;
  metrics: { label: string; value: string }[];
};

export const projects: Project[] = [
  {
    slug: 'enterprise-knowledge-analytics-agent',
    title: 'Enterprise Knowledge and Analytics Agent',
    category: 'Agentic AI · Personal project',
    question: 'Can an AI assistant show where its answer came from?',
    description: 'A LangGraph workflow answers questions from policy documents with citations and routes approved analytics requests to read-only SQL.',
    repository: 'https://github.com/Dev-Divyendh/enterprise-knowledge-analytics-agent',
    tools: ['Python', 'FastAPI', 'LangGraph', 'PostgreSQL', 'pgvector', 'SQLGlot', 'Ollama'],
    approach: [
      'I built a deterministic router in LangGraph to handle four kinds of requests. It can look up a policy, run approved analytics, ask for clarification, or refuse the request.',
      'For policy questions, the service retrieves evidence from Markdown documents and answers with application-controlled citations. It abstains when it cannot find sufficient evidence.',
      'For approved analytics, I combined SQL structure validation with a restricted PostgreSQL role and a read-only transaction. The database enforces the access boundary.',
    ],
    result: 'I evaluated retrieval and grounding using 18 fixed policy cases. The project also demonstrates an aggregate expense query end to end against synthetic data.',
    scope: 'I created the documents and records for a fictional organization. The current implementation ingests Markdown and supports one allowlisted analytics operation. I tested it on a small local corpus.',
    metrics: [
      { label: 'Policy evaluation cases', value: '18' },
      { label: 'Synthetic source documents', value: '6' },
      { label: 'Documented request paths', value: '4' },
    ],
  },
  {
    slug: 'intelligent-search-ranking-platform',
    title: 'Intelligent Search and Ranking Platform',
    category: 'Search & ranking',
    question: 'What happens when a shopper describes a product without naming it?',
    description: 'A product search service compares keyword search, semantic retrieval, hybrid ranking, and a reranker against the same set of shopping queries.',
    repository: 'https://github.com/Dev-Divyendh/intelligent-search-ranking-platform',
    tools: ['Python', 'FastAPI', 'OpenSearch', 'BM25', 'BGE embeddings', 'RRF', 'MiniLM', 'ONNX Runtime'],
    approach: [
      'I built a FastAPI service with explicit brand, category, price, and stock filters. The search backend supports BM25 keyword retrieval and approximate nearest-neighbor search over BGE embeddings.',
      'I compared those two retrieval methods with reciprocal rank fusion (RRF) and a MiniLM reranker. A fixed set of shopping queries tested exact product IDs, paraphrases, attributes, and an impossible price filter.',
    ],
    result: 'RRF improved NDCG@10, a measure of ranking quality, from 0.819 for BM25 to 0.903 and became the default. MiniLM raised top-ten precision but pushed four exact product matches beyond the first page.',
    scope: 'The benchmark used one local OpenSearch node, 504 synthetic products, and 40 curated queries. Relevance scores cover the 39 answerable queries. The reported latency is a local search measurement.',
    metrics: [
      { label: 'BM25 NDCG@10', value: '0.819' },
      { label: 'RRF NDCG@10', value: '0.903' },
      { label: 'RRF median local search latency', value: '21.26 ms' },
    ],
  },
  {
    slug: 'transaction-risk-ml-platform',
    title: 'Temporal Transaction Risk and ML Monitoring Platform',
    category: 'Machine learning & monitoring',
    question: 'What changes when the fraud labels arrive a day later?',
    description: 'A transaction risk model prioritizes analyst reviews and shows how monitoring changes as fraud labels become available.',
    repository: 'https://github.com/Dev-Divyendh/transaction-risk-ml-platform',
    tools: ['Python', 'scikit-learn', 'XGBoost', 'MLflow', 'FastAPI', 'Parquet'],
    approach: [
      'I kept transactions in time order, compared four class-weighted models, and selected a calibrated random forest by validation average precision. I froze the model and review thresholds before evaluating the final period.',
      'Batch scoring and the FastAPI service use the same review rules. I logged the experiments in MLflow and built a monitoring replay that tracks data and score drift while waiting for outcome labels.',
    ],
    result: 'On 56,962 held-out transactions, the model flagged 58 of 75 labeled frauds and sent 16 genuine transactions to review. Average precision improved from validation to the held-out period, while estimated decision cost per 10,000 transactions rose by 29.7%.',
    scope: 'The OpenML dataset covers two days of historical transactions. The 24-hour label delay and the 25-to-1 cost ratio for a missed fraud versus a genuine alert were assumptions in this retrospective experiment.',
    metrics: [
      { label: 'Labeled frauds flagged', value: '58 / 75' },
      { label: 'Genuine transactions flagged', value: '16' },
      { label: 'Held-out average precision', value: '0.7953' },
    ],
  },
  {
    slug: 'student-survey-microservice',
    title: 'Student Survey Microservice',
    category: 'Backend & cloud · Team project',
    question: 'How does a survey API go from a commit to a cloud deployment?',
    description: 'A Spring Boot survey API paired with a Jenkins pipeline that packages the service and deploys it to Kubernetes on AWS.',
    repository: 'https://github.com/Dev-Divyendh/Containerizing-Microservices-Using-SpringBoot-Docker-Kubernetes-Jenkins',
    tools: ['Java 17', 'Spring Boot', 'MySQL', 'AWS EC2', 'Amazon RDS', 'Docker', 'Kubernetes', 'Jenkins', 'Postman'],
    approach: [
      'We built REST endpoints for creating, listing, retrieving, updating, and deleting survey records. The service persists data to MySQL on Amazon RDS.',
      'We packaged the application in Docker and set up Jenkins to build and publish the image and apply the Kubernetes manifests to a k3s cluster on EC2. We exercised the API separately in Postman.',
    ],
    result: 'The project connected the Spring Boot API, managed database, container registry, and cluster in a documented deployment workflow.',
    scope: 'This was a university team project focused on connecting an application to cloud infrastructure and practicing release automation.',
    metrics: [
      { label: 'REST endpoints', value: '5' },
      { label: 'Jenkins pipeline stages', value: '4' },
    ],
  },
  {
    slug: 'machine-unlearning-cifar10',
    title: 'Machine Unlearning on CIFAR-10',
    category: 'Applied machine learning',
    question: 'Can a model forget examples and still classify unseen images?',
    description: 'An experiment with ResNet-18 that compares how different training strategies affect accuracy on examples selected for forgetting and on held-out images.',
    repository: 'https://github.com/Dev-Divyendh/Efficient-Machine-Unlearning-on-CIFAR-10',
    tools: ['Python', 'ResNet-18', 'CIFAR-10', 'Jupyter'],
    approach: [
      'I divided CIFAR-10 into retain, forget, validation, and test sets. Each experiment started with ResNet-18 and tracked accuracy across those splits.',
      'I compared retain-only fine-tuning with gradient reversal and hybrid variants. Gradient reversal trained against correct classification on the forget set, while fine-tuning protected performance on the remaining data.',
    ],
    result: 'The retain-only model reached 99.22% forget-set accuracy and 88.54% test accuracy. A hybrid variant with periodic fine-tuning brought forget-set accuracy down to 71.76% and reached 85.08% test accuracy.',
    scope: 'These measurements describe one CIFAR-10 experiment. Lower forget-set accuracy shows how the model behaved on those examples. Establishing a privacy guarantee would require separate tests.',
    metrics: [
      { label: 'Forget-set accuracy with retain-only fine-tuning', value: '99.22%' },
      { label: 'Forget-set accuracy with the hybrid variant', value: '71.76%' },
      { label: 'Test accuracy with the hybrid variant', value: '85.08%' },
    ],
  },
];

export const moreProjects: { title: string; description: string; repository: string }[] = [
  {
    title: 'COMPAS Fairness Analysis',
    description: 'An offline study comparing group-level prediction rates and evaluating a Fairlearn classifier on COMPAS data.',
    repository: 'https://github.com/Dev-Divyendh/Uncovering-Bias-and-Ensuring-Fairness-A-COMPAS-Algorithm-Analysis',
  },
  {
    title: 'Door Dining',
    description: 'A responsive food ordering app with cuisine filters, a dynamic cart, and restaurant onboarding powered by Firebase.',
    repository: 'https://github.com/Dev-Divyendh/Door-Dining-A-Food-Ordering-App',
  },
  {
    title: 'Amazon Product Recommendation System',
    description: 'A Python notebook project that processes Amazon electronics reviews and compares five models using features from the review text.',
    repository: 'https://github.com/Dev-Divyendh/Amazon-Product-Recommendation-system',
  },
  {
    title: 'Predicting Fake Job Postings with PySpark',
    description: 'A distributed text classification pipeline that vectorizes job listings with TF-IDF and compares four Spark MLlib models.',
    repository: 'https://github.com/Dev-Divyendh/Predicting-Fake-Job-Postings-using-pyspark-HDFS',
  },
];
