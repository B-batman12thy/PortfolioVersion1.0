import { Localized } from '../services/translation.service';

export type Block =
  | { type: 'p'; text: Localized }
  | { type: 'h2'; text: Localized }
  | { type: 'ul'; items: Localized[] }
  | { type: 'code'; lang: string; code: string }
  | { type: 'quote'; text: Localized };

export interface Article {
  slug: string;
  date: string;          // ISO date
  readTime: number;      // minutes
  tags: string[];
  title: Localized;
  excerpt: Localized;
  blocks: Block[];
  video?: { label: Localized; url: string };
}

export interface UpcomingTopic {
  title: Localized;
  tags: string[];
}

const L = (fr: string, en: string): Localized => ({ fr, en });

export const ARTICLES: Article[] = [
  // ------------------------------------------------------------------
  {
    slug: 'paiements-wave-orange-money-nestjs',
    date: '2026-11-18',
    readTime: 7,
    tags: ['NestJS', 'Paiements', 'Architecture'],
    title: L(
      'Intégrer Wave et Orange Money dans une API NestJS sans perdre un paiement',
      'Integrating Wave and Orange Money into a NestJS API without losing a payment'
    ),
    excerpt: L(
      'Statuts, webhooks, idempotence et réconciliation : le modèle que j’utilise en production pour fiabiliser les paiements mobiles.',
      'Statuses, webhooks, idempotency and reconciliation: the model I use in production to make mobile payments reliable.'
    ),
    blocks: [
      { type: 'p', text: L(
        'En Afrique de l’Ouest, le mobile money est souvent le moyen de paiement principal. Intégrer Wave ou Orange Money paraît simple : on crée une session, on redirige l’utilisateur, on reçoit une notification. En pratique, c’est là que les problèmes commencent : webhooks reçus deux fois, utilisateurs qui ferment l’app avant la redirection, statuts qui changent en retard.',
        'In West Africa, mobile money is often the main payment method. Integrating Wave or Orange Money looks simple: create a session, redirect the user, receive a notification. In practice, that is where problems start: webhooks delivered twice, users closing the app before the redirect, statuses that change late.'
      ) },
      { type: 'h2', text: L('1. Un paiement est une machine à états', '1. A payment is a state machine') },
      { type: 'p', text: L(
        'Je stocke chaque tentative dans une table dédiée avec une référence unique générée côté serveur, et un statut qui ne peut évoluer que dans un sens : PENDING → PAID, FAILED ou EXPIRED. Jamais de retour en arrière.',
        'I store each attempt in a dedicated table with a unique server-generated reference, and a status that can only move forward: PENDING → PAID, FAILED or EXPIRED. Never backwards.'
      ) },
      { type: 'code', lang: 'prisma', code:
`model Payment {
  id          String        @id @default(cuid())
  reference   String        @unique
  provider    PayProvider   // WAVE | ORANGE_MONEY
  amount      Int
  currency    String        @default("XOF")
  status      PaymentStatus @default(PENDING)
  providerRef String?
  createdAt   DateTime      @default(now())
  updatedAt   DateTime      @updatedAt
}` },
      { type: 'h2', text: L('2. Le webhook doit être idempotent', '2. The webhook must be idempotent') },
      { type: 'p', text: L(
        'Un fournisseur peut renvoyer la même notification plusieurs fois. Plutôt que de lire puis écrire, je fais une mise à jour conditionnelle : seule une ligne encore en PENDING peut changer. Si le webhook arrive deux fois, la seconde mise à jour ne touche aucune ligne.',
        'A provider may send the same notification several times. Instead of read-then-write, I use a conditional update: only a row still PENDING can change. If the webhook arrives twice, the second update touches no rows.'
      ) },
      { type: 'code', lang: 'ts', code:
`@Post('webhooks/:provider')
async handle(
  @Param('provider') provider: PayProvider,
  @Req() req: RawBodyRequest<Request>,
  @Headers() headers: Record<string, string>,
) {
  this.payments.verifySignature(provider, req.rawBody!, headers);
  const event = this.payments.parseEvent(provider, req.body);

  const { count } = await this.prisma.payment.updateMany({
    where: { reference: event.reference, status: 'PENDING' },
    data: { status: event.status, providerRef: event.providerRef },
  });

  if (count === 1 && event.status === 'PAID') {
    await this.orders.fulfil(event.reference); // side effects run once
  }
  return { received: true };
}` },
      { type: 'h2', text: L('3. Ne jamais faire confiance au client', '3. Never trust the client') },
      { type: 'ul', items: [
        L('Vérifier la signature du webhook sur le corps brut (rawBody), pas sur le JSON reparsé.', 'Verify the webhook signature on the raw body, not on re-parsed JSON.'),
        L('Ne jamais marquer un paiement payé à partir de la redirection de succès côté mobile.', 'Never mark a payment as paid from the mobile success redirect.'),
        L('Comparer le montant et la devise reçus avec ceux enregistrés.', 'Compare the received amount and currency with the stored ones.'),
      ] },
      { type: 'h2', text: L('4. Réconcilier ce qui reste en attente', '4. Reconcile what stays pending') },
      { type: 'p', text: L(
        'Un job planifié interroge l’API du fournisseur pour les paiements PENDING depuis plus de quelques minutes, puis les passe en PAID ou EXPIRED. C’est le filet de sécurité qui rattrape les webhooks perdus.',
        'A scheduled job queries the provider API for payments PENDING for more than a few minutes, then moves them to PAID or EXPIRED. It is the safety net that catches lost webhooks.'
      ) },
      { type: 'quote', text: L(
        'Un bon système de paiement n’est pas celui qui ne rate jamais un webhook, c’est celui qui s’en remet tout seul.',
        'A good payment system is not one that never misses a webhook — it is one that recovers on its own.'
      ) },
    ]
  },

  // ------------------------------------------------------------------
  {
    slug: 'bullmq-redis-nestjs-traitements-asynchrones',
    date: '2026-11-04',
    readTime: 6,
    tags: ['NestJS', 'BullMQ', 'Redis'],
    title: L(
      'BullMQ + Redis avec NestJS : sortir le lent de la requête HTTP',
      'BullMQ + Redis with NestJS: moving slow work out of the HTTP request'
    ),
    excerpt: L(
      'E-mails, notifications, génération de PDF : comment je découpe le travail en jobs fiables, avec retries et backoff.',
      'Emails, notifications, PDF generation: how I split work into reliable jobs with retries and backoff.'
    ),
    blocks: [
      { type: 'p', text: L(
        'Une requête HTTP devrait répondre vite. Envoyer un e-mail, redimensionner une image ou appeler une API tierce lente n’a rien à y faire. La solution classique : une file d’attente. Avec NestJS, BullMQ et Redis, la mise en place prend quelques minutes.',
        'An HTTP request should respond fast. Sending an email, resizing an image or calling a slow third-party API does not belong there. The classic answer: a queue. With NestJS, BullMQ and Redis, the setup takes minutes.'
      ) },
      { type: 'h2', text: L('Déclarer la file', 'Registering the queue') },
      { type: 'code', lang: 'ts', code:
`@Module({
  imports: [
    BullModule.forRoot({ connection: { host: 'localhost', port: 6379 } }),
    BullModule.registerQueue({ name: 'emails' }),
  ],
  providers: [EmailProcessor],
})
export class EmailsModule {}` },
      { type: 'h2', text: L('Produire un job', 'Producing a job') },
      { type: 'code', lang: 'ts', code:
`constructor(@InjectQueue('emails') private readonly emails: Queue) {}

await this.emails.add('welcome', { userId }, {
  attempts: 5,
  backoff: { type: 'exponential', delay: 2000 },
  removeOnComplete: true,
});` },
      { type: 'h2', text: L('Consommer le job', 'Consuming the job') },
      { type: 'code', lang: 'ts', code:
`@Processor('emails')
export class EmailProcessor extends WorkerHost {
  async process(job: Job<{ userId: string }>) {
    const user = await this.users.findById(job.data.userId);
    await this.mailer.sendWelcome(user);
  }
}` },
      { type: 'h2', text: L('Les règles que je m’impose', 'Rules I follow') },
      { type: 'ul', items: [
        L('Un job doit être idempotent : il peut être rejoué sans effet de bord en double.', 'A job must be idempotent: it can be replayed without duplicate side effects.'),
        L('Passer des identifiants dans le payload, pas des objets entiers qui deviennent obsolètes.', 'Pass IDs in the payload, not whole objects that go stale.'),
        L('Toujours définir attempts + backoff : les API tierces échouent, c’est normal.', 'Always set attempts + backoff: third-party APIs fail, that is normal.'),
        L('Surveiller les jobs en échec et alerter au-delà d’un seuil.', 'Monitor failed jobs and alert above a threshold.'),
      ] },
    ]
  },

  // ------------------------------------------------------------------
  {
    slug: 'relire-du-code-genere-par-ia-checklist',
    date: '2026-10-21',
    readTime: 5,
    tags: ['IA', 'Qualité', 'Code review'],
    title: L(
      'Relire du code généré par IA : ma checklist',
      'Reviewing AI-generated code: my checklist'
    ),
    excerpt: L(
      'Après des mois à évaluer du code produit par des modèles, voici ce que je vérifie systématiquement avant qu’il n’arrive en production.',
      'After months of evaluating model-generated code, here is what I always check before it reaches production.'
    ),
    blocks: [
      { type: 'p', text: L(
        'Le code généré par IA est souvent plausible : il compile, il a l’air propre, les noms sont bons. C’est précisément ce qui le rend dangereux. Voici la grille que j’applique.',
        'AI-generated code is often plausible: it compiles, it looks clean, the names are right. That is exactly what makes it dangerous. Here is the grid I apply.'
      ) },
      { type: 'h2', text: L('Exactitude', 'Correctness') },
      { type: 'ul', items: [
        L('Les cas limites : liste vide, valeur nulle, fuseaux horaires, doublons.', 'Edge cases: empty list, null value, time zones, duplicates.'),
        L('Le code fait-il vraiment ce que la demande décrit, ou une version voisine ?', 'Does the code really do what the request describes, or a nearby version?'),
        L('Les API et paquets utilisés existent-ils vraiment, dans cette version ?', 'Do the APIs and packages used actually exist, in that version?'),
      ] },
      { type: 'h2', text: L('Sécurité', 'Security') },
      { type: 'ul', items: [
        L('Entrées validées et requêtes paramétrées (pas de concaténation SQL).', 'Validated inputs and parameterised queries (no SQL concatenation).'),
        L('Contrôle d’accès : l’utilisateur a-t-il le droit d’accéder à cette ressource précise ?', 'Access control: is the user allowed to access this exact resource?'),
        L('Aucun secret en dur, aucune donnée sensible dans les logs.', 'No hard-coded secrets, no sensitive data in logs.'),
      ] },
      { type: 'h2', text: L('Performance et maintenabilité', 'Performance and maintainability') },
      { type: 'ul', items: [
        L('Requêtes N+1 cachées dans des boucles.', 'N+1 queries hidden in loops.'),
        L('Gestion d’erreurs réelle, pas un catch qui avale tout.', 'Real error handling, not a catch that swallows everything.'),
        L('Cohérence avec l’architecture existante plutôt qu’un style « générique ».', 'Consistency with the existing architecture rather than a “generic” style.'),
        L('Des tests qui vérifient le comportement, pas seulement qu’une fonction est appelée.', 'Tests that check behaviour, not just that a function was called.'),
      ] },
      { type: 'quote', text: L(
        'L’IA accélère l’écriture du code. La responsabilité de ce qui part en production reste la nôtre.',
        'AI speeds up writing code. Responsibility for what ships to production stays ours.'
      ) },
    ]
  },

  // ------------------------------------------------------------------
  {
    slug: 'ai-engineering-101-modeles-de-fondation',
    date: '2026-10-08',
    readTime: 4,
    tags: ['IA', 'AI Engineering 101'],
    title: L(
      'AI Engineering 101 : c’est quoi, un modèle de fondation ?',
      'AI Engineering 101: what is a foundation model?'
    ),
    excerpt: L(
      'Le premier concept de ma série vidéo : pourquoi les grands modèles ont changé la façon de construire des produits IA.',
      'The first concept of my video series: why large models changed how we build AI products.'
    ),
    video: { label: L('Voir la série sur YouTube', 'Watch the series on YouTube'), url: 'https://www.youtube.com/@All_mightyDev' },
    blocks: [
      { type: 'p', text: L(
        'Pendant longtemps, construire une fonctionnalité d’IA voulait dire entraîner son propre modèle, sur ses propres données étiquetées. Les modèles de fondation ont changé la donne.',
        'For a long time, building an AI feature meant training your own model on your own labelled data. Foundation models changed that.'
      ) },
      { type: 'h2', text: L('L’idée', 'The idea') },
      { type: 'p', text: L(
        'Un modèle de fondation est entraîné une fois, à très grande échelle, sur d’énormes volumes de données, souvent en auto-supervision : le modèle apprend par exemple à prédire la suite d’un texte, sans étiquetage manuel. Il devient alors une base générale que l’on adapte à de nombreuses tâches.',
        'A foundation model is trained once, at very large scale, on huge amounts of data, often with self-supervision: the model learns for example to predict the next part of a text, without manual labelling. It then becomes a general base that can be adapted to many tasks.'
      ) },
      { type: 'h2', text: L('Ce que ça change pour un développeur', 'What it changes for a developer') },
      { type: 'ul', items: [
        L('On part d’un modèle existant au lieu de partir de zéro.', 'You start from an existing model instead of from scratch.'),
        L('On l’adapte surtout par le prompt, le contexte (RAG) ou, si besoin, le fine-tuning.', 'You adapt it mostly through prompting, context (RAG) or, if needed, fine-tuning.'),
        L('Le vrai travail se déplace vers l’évaluation, la fiabilité et l’intégration produit.', 'The real work moves to evaluation, reliability and product integration.'),
      ] },
      { type: 'p', text: L(
        'C’est ce glissement — de l’entraînement de modèles vers la construction d’applications au-dessus de modèles — que l’on appelle souvent l’AI engineering. J’explique un concept par vidéo courte dans la série AI Engineering 101.',
        'This shift — from training models to building applications on top of them — is what is often called AI engineering. I explain one concept per short video in the AI Engineering 101 series.'
      ) },
    ]
  }
];

export const UPCOMING: UpcomingTopic[] = [
  { title: L('Prisma + PostgreSQL : 5 optimisations de requêtes qui comptent vraiment', 'Prisma + PostgreSQL: 5 query optimisations that actually matter'), tags: ['Prisma', 'PostgreSQL'] },
  { title: L('Structurer un SaaS NestJS en modules : mon architecture type', 'Structuring a NestJS SaaS into modules: my reference architecture'), tags: ['NestJS', 'Architecture'] },
  { title: L('Publier une app Flutter sur Google Play et l’App Store sans stress', 'Shipping a Flutter app to Google Play and the App Store without stress'), tags: ['Flutter', 'Mobile'] },
  { title: L('RBAC dans une API : rôles, permissions et pièges courants', 'RBAC in an API: roles, permissions and common pitfalls'), tags: ['Sécurité', 'NestJS'] }
];
