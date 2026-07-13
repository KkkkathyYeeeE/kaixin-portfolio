// Partial translations are intentional: any missing field falls back to its English source text.
export const storyTranslations: Record<string, any> = {
  warwick: {
    shortTitle: { zh: '华威学习', fr: 'Warwick', es: 'Warwick' },
    title: { zh: '华威篇：在跨学科学习中建立思考方式', fr: 'Chapitre Warwick : apprendre à penser entre plusieurs disciplines', es: 'Capítulo Warwick: aprender a pensar entre distintas disciplinas' },
    subtitle: { zh: '从适应新的学术体系，到连接数学、统计、运筹学与经济学。', fr: 'De l’adaptation à un nouveau système universitaire à la connexion entre mathématiques, statistiques, recherche opérationnelle et économie.', es: 'De adaptarme a un nuevo sistema académico a conectar matemáticas, estadística, investigación operativa y economía.' },
    hero: { unlockText: { zh: '发现学术成长路线', fr: 'Parcours académique découvert', es: 'Ruta académica descubierta' }, oneSentenceStory: { zh: '这一章记录了我如何通过建模、优化和更好的问题构建，逐渐建立学术信心。', fr: 'Ce chapitre retrace la construction progressive de ma confiance grâce à la modélisation, l’optimisation et une meilleure formulation des problèmes.', es: 'Este capítulo muestra cómo fui ganando confianza mediante modelos, optimización y una mejor definición de problemas.' }, currentReflection: { zh: '最重要的变化，是从“应该套用哪个公式”转向“这个模型要支持什么决策”。', fr: 'Le changement le plus utile a été de passer de « quelle formule appliquer ? » à « quelle décision ce modèle doit-il soutenir ? »', es: 'El cambio más útil fue pasar de preguntar «¿qué fórmula corresponde?» a «¿qué decisión debe apoyar este modelo?»' } },
    growthKeywords: { zh: ['分析思维', '统计建模', '优化', '韧性', '学术成长', '自主学习'], fr: ['pensée analytique', 'modélisation statistique', 'optimisation', 'résilience', 'progression académique', 'autonomie'], es: ['pensamiento analítico', 'modelización estadística', 'optimización', 'resiliencia', 'crecimiento académico', 'aprendizaje autónomo'] },
    timeline: {
      'warwick-arrival': { title: { zh: '初到英国与适应', fr: 'Arriver et s’adapter', es: 'Llegar y adaptarse' }, shortStory: { zh: '进入国际预科后，我开始适应新的语言、课堂文化与考核方式。', fr: 'Le programme préparatoire m’a demandé de m’adapter à une nouvelle langue et à de nouvelles méthodes d’évaluation.', es: 'En el programa preparatorio aprendí a trabajar con un nuevo idioma y otro sistema de evaluación.' }, growthPoint: { zh: '适应变成了一个可以拆解的过程：更早提问、刻意练习、诚实复盘。', fr: 'L’adaptation est devenue un processus : demander plus tôt, pratiquer et revoir honnêtement.', es: 'La adaptación se convirtió en un proceso: preguntar antes, practicar y revisar con honestidad.' } },
      'warwick-morse': { title: { zh: '在 MORSE 中建立跨学科连接', fr: 'Penser à travers MORSE', es: 'Pensar a través de MORSE' } },
      'warwick-projects': { title: { zh: '从考试走向实际模型', fr: 'Des examens aux modèles pratiques', es: 'De los exámenes a modelos prácticos' } },
    },
    moments: { 'warwick-first-term': { originalText: { zh: '终于开始理解这里的学习节奏。', fr: 'Je commence enfin à comprendre le rythme des études ici.', es: 'Por fin empiezo a entender el ritmo de estudio aquí.' }, currentReflection: { zh: '现在回看，这不只是“适应环境”，而是在学习如何独立提问和管理不确定性。', fr: 'Avec le recul, il s’agissait surtout d’apprendre à poser de meilleures questions et à gérer l’incertitude.', es: 'Mirando atrás, se trataba de aprender a hacer mejores preguntas y gestionar la incertidumbre.' }, growthTags: { zh: ['适应', '独立', '学术信心'], fr: ['adaptation', 'autonomie', 'confiance'], es: ['adaptación', 'independencia', 'confianza académica'] } } },
    archives: { 'warwick-simulation': { title: { zh: '仿真建模项目报告', fr: 'Rapport de simulation', es: 'Informe de simulación' }, description: { zh: '一个评估需求增长、等待时间、资源利用率与流程瓶颈的离散事件仿真项目。', fr: 'Un projet de simulation à événements discrets sur la demande, l’attente, l’utilisation et les goulots.', es: 'Un proyecto de simulación de eventos discretos sobre demanda, espera, utilización y cuellos de botella.' } } },
  },
  media: {
    shortTitle: { zh: '媒体与宣传', fr: 'Médias', es: 'Medios' }, title: { zh: '媒体篇：把故事转化为公共表达', fr: 'Chapitre médias : transformer les histoires en communication publique', es: 'Capítulo de medios: convertir historias en comunicación pública' }, subtitle: { zh: '从内容策划、直播支持，到将采访素材整理成清晰的公开内容。', fr: 'Planification de contenu, soutien aux directs et transformation des entretiens en contenus clairs.', es: 'Planificación de contenido, apoyo en directos y conversión de entrevistas en materiales claros.' },
    hero: { unlockText: { zh: '制作台已解锁', fr: 'Table de production débloquée', es: 'Mesa de producción desbloqueada' }, oneSentenceStory: { zh: '这一章追踪一个内容想法如何走向发布、直播执行与表现复盘。', fr: 'Ce chapitre suit une idée jusqu’à la publication, au direct et à l’analyse des résultats.', es: 'Este capítulo sigue una idea hasta la publicación, el directo y la revisión de resultados.' }, currentReflection: { zh: '好的内容依赖协作：信息、视觉、节奏、受众和后续数据缺一不可。', fr: 'Un bon contenu dépend de la coordination du message, du visuel, du rythme, du public et des données.', es: 'Un buen contenido depende de coordinar mensaje, visuales, ritmo, audiencia y datos.' } },
    timeline: { 'media-planning': { title: { zh: '理解内容工作流', fr: 'Comprendre le flux de contenu', es: 'Comprender el flujo de contenido' } }, 'media-live': { title: { zh: '支持直播执行', fr: 'Soutenir les directs', es: 'Apoyar los directos' } }, 'media-edit': { title: { zh: '为平台进行剪辑适配', fr: 'Monter pour la plateforme', es: 'Editar para cada plataforma' } } },
    moments: { 'media-first-post': { originalText: { zh: '从空白页面到公众号推文发布，修改次数远比最终画面显示得多。', fr: 'De la page blanche à l’article publié : bien plus de révisions que l’écran final ne le montre.', es: 'De una página en blanco al artículo publicado: muchas más revisiones de las que muestra el resultado.' } } },
    archives: { 'media-wechat': { title: { zh: '微信公众号文章排版', fr: 'Mise en page WeChat', es: 'Diseño de artículo de WeChat' } } },
  },
  finance: {
    shortTitle: { zh: '金融运营', fr: 'Finance', es: 'Finanzas' }, title: { zh: '金融篇：理解市场如何被组织和运转', fr: 'Chapitre finance : comprendre comment les marchés sont organisés', es: 'Capítulo financiero: comprender cómo se organizan los mercados' }, subtitle: { zh: '把市场讨论、风险信息与运营笔记整理成团队可使用的结构化材料。', fr: 'Transformer les discussions de marché et les risques en informations structurées et utiles.', es: 'Convertir conversaciones de mercado e información de riesgo en materiales estructurados y útiles.' },
    hero: { unlockText: { zh: '市场笔记已解锁', fr: 'Carnet de marché débloqué', es: 'Cuaderno de mercado desbloqueado' }, oneSentenceStory: { zh: '这一章关注金融信息如何从讨论走向结构化的业务行动。', fr: 'Ce chapitre explore le passage de l’information financière à l’action opérationnelle.', es: 'Este capítulo explora cómo la información financiera se convierte en acción operativa.' }, currentReflection: { zh: '这段实习让我看到，信息质量、风险意识与明确跟进共同构成日常金融运营。', fr: 'Ce stage a rendu les marchés plus concrets : qualité de l’information, risque et suivi structurent les opérations.', es: 'Las prácticas hicieron los mercados más concretos: información, riesgo y seguimiento organizan las operaciones.' } },
    timeline: { 'finance-onboarding': { title: { zh: '建立市场词汇体系', fr: 'Construire un vocabulaire de marché', es: 'Construir un vocabulario de mercado' } }, 'finance-meetings': { title: { zh: '在会议中捕捉决策信息', fr: 'Écouter pour identifier les décisions', es: 'Escuchar para identificar decisiones' } }, 'finance-reflection': { title: { zh: '连接宏观信息与业务运营', fr: 'Relier macroéconomie et opérations', es: 'Conectar macroeconomía y operaciones' } } },
    moments: { 'finance-notebook': { originalText: { zh: '一本新笔记：一页记录交易机制，下一页写下还需要回答的问题。', fr: 'Un nouveau carnet : les mécanismes d’un côté, les questions restantes de l’autre.', es: 'Un cuaderno nuevo: mecanismos en una página y preguntas pendientes en la siguiente.' } } },
    archives: { 'finance-market-notes': { title: { zh: '市场信息笔记', fr: 'Notes d’information de marché', es: 'Notas de información de mercado' } } },
  },
  'campus-marketing': {
    shortTitle: { zh: '校园营销', fr: 'Marketing local', es: 'Marketing local' }, title: { zh: '营销篇：连接用户、社群与本地商户', fr: 'Chapitre marketing : relier utilisateurs, communautés et commerces locaux', es: 'Capítulo de marketing: conectar usuarios, comunidades y negocios locales' }, subtitle: { zh: '通过校园沟通、社群运营与反馈循环，理解本地推广如何真正运转。', fr: 'Comprendre le marketing local grâce aux échanges sur le campus, aux communautés et aux retours.', es: 'Comprender el marketing local mediante conversaciones, comunidades y ciclos de feedback.' },
    hero: { unlockText: { zh: '本地网络已解锁', fr: 'Réseau local débloqué', es: 'Red local desbloqueada' }, oneSentenceStory: { zh: '这一章记录服务如何通过持续的小互动连接学生、社团、场地与商户。', fr: 'Ce chapitre suit les petites interactions reliant un service aux étudiants et partenaires locaux.', es: 'Este capítulo sigue las pequeñas interacciones que conectan un servicio con estudiantes y socios locales.' }, currentReflection: { zh: '本地营销不只是触达，信任、时机与有效反馈决定一场活动能否真正传播。', fr: 'Le marketing local ne dépend pas seulement de la portée, mais aussi de la confiance et du retour utile.', es: 'El marketing local no depende solo del alcance, sino también de la confianza y del feedback útil.' } },
    timeline: { 'campus-first': { title: { zh: '从真实对话开始', fr: 'Commencer par de vraies conversations', es: 'Empezar con conversaciones reales' } }, 'campus-community': { title: { zh: '维护本地社群', fr: 'Animer les communautés locales', es: 'Gestionar comunidades locales' } }, 'campus-partners': { title: { zh: '协调本地推广渠道', fr: 'Coordonner les canaux locaux', es: 'Coordinar canales locales' } } },
    moments: { 'campus-first-day': { originalText: { zh: '一天的二维码、问题，以及如何向匆忙的学生讲清楚价值。', fr: 'Une journée de QR codes, de questions et d’explications à simplifier.', es: 'Un día de códigos QR, preguntas y explicaciones que debían ser más claras.' } } },
    archives: { 'campus-poster': { title: { zh: '校园推广海报', fr: 'Affiche de promotion campus', es: 'Cartel de promoción universitaria' } } },
  },
  dance: {
    shortTitle: { zh: '舞蹈领导力', fr: 'Danse', es: 'Danza' }, title: { zh: '舞蹈篇：用节奏、团队与舞台学习领导', fr: 'Chapitre danse : diriger par le rythme, l’équipe et la scène', es: 'Capítulo de danza: liderar mediante ritmo, equipo y escenario' }, subtitle: { zh: '一段由排练、Showcase、演出压力与共同责任构成的创意领导力故事。', fr: 'Une histoire de leadership créatif construite par les répétitions, les spectacles et la responsabilité partagée.', es: 'Una historia de liderazgo creativo construida con ensayos, espectáculos y responsabilidad compartida.' },
    hero: { unlockText: { zh: '后台路线已解锁', fr: 'Parcours backstage débloqué', es: 'Ruta entre bastidores desbloqueada' }, oneSentenceStory: { zh: '这一章记录我如何带领 30+ 人舞队，把创意变成排练、演出与共同信心。', fr: 'Ce chapitre montre comment une équipe de plus de 30 personnes transforme des idées en répétitions et spectacles.', es: 'Este capítulo muestra cómo un equipo de más de 30 personas convirtió ideas en ensayos y actuaciones.' }, currentReflection: { zh: '舞队领导让我明白，清晰计划与支持性的团队氛围并不冲突。', fr: 'La danse m’a appris qu’un plan clair et un environnement bienveillant se renforcent.', es: 'La danza me enseñó que un plan claro y un ambiente de apoyo se refuerzan.' } },
    timeline: { 'dance-join': { title: { zh: '找到创意社群', fr: 'Trouver une communauté créative', es: 'Encontrar una comunidad creativa' } }, 'dance-lead': { title: { zh: '带领排练与团队', fr: 'Diriger les répétitions et l’équipe', es: 'Dirigir ensayos y personas' } }, 'dance-showcase': { title: { zh: '打造年度 Showcase', fr: 'Construire le showcase', es: 'Construir el showcase' } } },
    moments: { 'dance-first-stage': { originalText: { zh: '新的舞台、新的团队，以及一种有用的紧张感。', fr: 'Une nouvelle scène, une nouvelle équipe et un trac utile.', es: 'Un escenario nuevo, un equipo nuevo y unos nervios útiles.' } } },
    archives: { 'dance-first-photo': { title: { zh: '第一次华威演出', fr: 'Première scène à Warwick', es: 'Primera actuación en Warwick' } } },
  },
  creator: {
    shortTitle: { zh: '内容创作', fr: 'Création', es: 'Creación' }, title: { zh: '创作者篇：用视觉叙事建立自己的声音', fr: 'Chapitre création : construire une voix par le récit visuel', es: 'Capítulo creativo: construir una voz mediante narrativa visual' }, subtitle: { zh: '持续练习选题、拍摄、剪辑、字幕、封面与平台适配。', fr: 'Une pratique continue du sujet, du tournage, du montage, des sous-titres et de la publication.', es: 'Una práctica continua de temas, grabación, edición, subtítulos y publicación.' },
    hero: { unlockText: { zh: '创作模式已解锁', fr: 'Mode création débloqué', es: 'Modo creativo desbloqueado' }, oneSentenceStory: { zh: '这一章是关于视觉节奏、简洁写作与独立制作的持续实验架。', fr: 'Ce chapitre rassemble des expériences de rythme visuel, d’écriture concise et de production autonome.', es: 'Este capítulo reúne experimentos de ritmo visual, escritura breve y producción independiente.' }, currentReflection: { zh: '独立创作让我学会在创意直觉与现实限制之间切换，而不是等待完美的 brief。', fr: 'Créer seule m’a appris à naviguer entre intuition et contraintes sans attendre un brief parfait.', es: 'Crear de forma independiente me enseñó a moverme entre intuición y límites sin esperar un brief perfecto.' } },
    timeline: { 'creator-observe': { title: { zh: '学习观察', fr: 'Apprendre à observer', es: 'Aprender a observar' } }, 'creator-produce': { title: { zh: '独立完成制作流程', fr: 'Produire de bout en bout', es: 'Producir de principio a fin' } }, 'creator-system': { title: { zh: '建立可重复的创作流程', fr: 'Construire un processus répétable', es: 'Construir un flujo repetible' } } },
    moments: { 'creator-notes': { originalText: { zh: '收集一些画面、颜色和句子，也许以后会变成作品。', fr: 'Une collection de cadres, couleurs et phrases qui deviendront peut-être un projet.', es: 'Una colección de encuadres, colores y frases que quizá se conviertan en proyecto.' } } },
    archives: { 'creator-moodboard': { title: { zh: '视觉情绪板', fr: 'Moodboard visuel', es: 'Moodboard visual' } } },
  },
}

const dialogueTranslations: Record<string, any> = {
  warwick: { 'warwick-dialogue': { text: { zh: '你在这一章里发现了一张项目室便签。', fr: 'Vous avez trouvé une note de projet.', es: 'Has encontrado una nota del proyecto.' }, choices: [
    { label: { zh: '打开隐藏的模型记忆', fr: 'Ouvrir le souvenir du modèle', es: 'Abrir el recuerdo del modelo' } },
    { label: { zh: '查看项目证据', fr: 'Voir les preuves du projet', es: 'Ver las pruebas del proyecto' } },
    { label: { zh: '听听凯心现在的回望', fr: 'Écouter la réflexion de Kaixin', es: 'Escuchar la reflexión de Kaixin' } },
  ] } },
  media: { 'media-dialogue': { text: { zh: '制作台上留下了一个草稿文件夹。', fr: 'Un dossier de brouillons reste sur la table de production.', es: 'Hay una carpeta de borradores en la mesa de producción.' }, choices: [
    { label: { zh: '打开剪辑室笔记', fr: 'Ouvrir la note de montage', es: 'Abrir la nota de edición' } },
    { label: { zh: '查看活动成果', fr: 'Voir les preuves de campagne', es: 'Ver las pruebas de campaña' } },
    { label: { zh: '看看这段经历改变了什么', fr: 'Demander ce qui a changé', es: 'Preguntar qué cambió' } },
  ] } },
  finance: { 'finance-dialogue': { text: { zh: '一条页边笔记把这段实习与后来的优化项目连接起来。', fr: 'Une note relie ce stage à un projet d’optimisation ultérieur.', es: 'Una nota conecta estas prácticas con un proyecto posterior de optimización.' }, choices: [
    { label: { zh: '揭示这条连接', fr: 'Révéler la connexion', es: 'Revelar la conexión' } },
    { label: { zh: '打开市场笔记档案', fr: 'Ouvrir les notes de marché', es: 'Abrir las notas de mercado' } },
    { label: { zh: '阅读现在的看法', fr: 'Lire la réflexion actuelle', es: 'Leer la reflexión actual' } },
  ] } },
  'campus-marketing': { 'campus-dialogue': { text: { zh: '本地地图上仍亮着一个活动标记。', fr: 'Un repère de campagne reste actif sur la carte locale.', es: 'Un marcador de campaña sigue activo en el mapa local.' }, choices: [
    { label: { zh: '沿着反馈循环探索', fr: 'Suivre la boucle de retour', es: 'Seguir el ciclo de feedback' } },
    { label: { zh: '查看本地活动档案', fr: 'Voir les archives locales', es: 'Ver el archivo local' } },
    { label: { zh: '问问什么最重要', fr: 'Demander ce qui comptait', es: 'Preguntar qué fue importante' } },
  ] } },
  dance: { 'dance-dialogue': { text: { zh: '一张后台提示卡里藏着最后一段记忆。', fr: 'Une fiche backstage contient un dernier souvenir.', es: 'Una tarjeta de bastidores guarda un último recuerdo.' }, choices: [
    { label: { zh: '翻开提示卡', fr: 'Retourner la fiche', es: 'Dar la vuelta a la tarjeta' } },
    { label: { zh: '进入 Showcase 档案', fr: 'Ouvrir les archives du showcase', es: 'Abrir el archivo del showcase' } },
    { label: { zh: '聊聊领导力', fr: 'Parler du leadership', es: 'Preguntar por el liderazgo' } },
  ] } },
  creator: { 'creator-dialogue': { text: { zh: '最终画面之后，还留着一个未完成的草稿。', fr: 'Un brouillon attend derrière la dernière image.', es: 'Hay un borrador detrás del último fotograma.' }, choices: [
    { label: { zh: '打开原型笔记', fr: 'Ouvrir la note de prototype', es: 'Abrir la nota del prototipo' } },
    { label: { zh: '浏览创作成果', fr: 'Parcourir les créations', es: 'Explorar las pruebas creativas' } },
    { label: { zh: '聊聊创作者身份', fr: 'Parler de l’identité créative', es: 'Preguntar por la identidad creativa' } },
  ] } },
}

Object.entries(dialogueTranslations).forEach(([chapterId, dialogue]) => {
  storyTranslations[chapterId].dialogue = dialogue
})
