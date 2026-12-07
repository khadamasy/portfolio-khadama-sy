/**
 * CONTENU DU PORTFOLIO — c'est le seul fichier à modifier pour mettre à jour le site.
 *
 * Les champs vides ('') ne s'affichent pas sur le site : remplissez-les quand vous avez l'information.
 * Rien n'a été inventé : les expériences et certifications sont vides tant que vous ne les ajoutez pas.
 */

export const profile = {
  name: 'Khadama SY',
  initials: 'KS',
  title: 'Cybersécurité & DevOps',
  headline: 'Diplômé en Télécommunications et Réseaux, spécialisé en cybersécurité et DevOps.',
  roles: ['Réseaux informatiques', 'Cybersécurité', 'DevOps', 'Télécommunications', 'Administration systèmes'],

  // Photo : déposez votre photo dans public/img/ puis indiquez son chemin, ex. '/img/khadama-sy.jpg'
  photo: '/img/khadama-sy.jpg',

  // CV : remplacez public/cv/CV-Khadama-SY.pdf par votre vrai CV (même nom de fichier)
  cv: '/cv/CV-Khadama-SY.pdf',

  // Coordonnées
  email: 'sykhadama@gmail.com',
  phone: '+221 77 670 02 93',
  location: '',         // ex. 'Dakar, Sénégal'
  github: 'https://github.com/khadamasy',
  linkedin: 'https://www.linkedin.com/in/khadama-sy-52a7a8251/',

  // Formulaire de contact : collez ici l'adresse d'un formulaire Formspree (https://formspree.io),
  // ex. 'https://formspree.io/f/abcdwxyz'. Sans adresse, le formulaire ouvre votre messagerie (mailto).
  formEndpoint: '',
}

export const about = {
  paragraphs: [
    "Titulaire d'une Licence en Télécommunications et Réseaux obtenue à l'EC2LT Dakar (promotion 2024-2025) avec la mention Très Bien, je me spécialise en cybersécurité et en DevOps.",
    "Mon parcours couvre les réseaux informatiques, les télécommunications, la cybersécurité et l'administration des systèmes. J'aime concevoir des infrastructures fiables, les automatiser et les protéger.",
  ],
  facts: [
    { icon: 'graduation', label: 'Formation', value: 'Licence Télécommunications et Réseaux' },
    { icon: 'shield', label: 'Spécialité', value: 'Cybersécurité & DevOps' },
    { icon: 'award', label: 'Mention', value: 'Très Bien' },
    { icon: 'building', label: 'Établissement', value: 'EC2LT Dakar' },
  ],
}

export const skills = [
  { icon: 'network', title: 'Réseaux', items: ['Cisco', 'TCP/IP', 'LAN/WAN', 'Routage', 'Switching', 'VLAN', 'RIP', 'OSPF', 'Wireshark', 'Zabbix'] },
  { icon: 'server', title: 'Systèmes', items: ['Ubuntu', 'Linux', 'Windows', 'Active Directory', 'SSH', 'Installation Windows & Linux', 'Configuration dual-boot', 'Réparation système Windows', 'Remplacement de composants PC'] },
  { icon: 'shield', title: 'Cybersécurité', items: ['Pare-feu', 'VPN', 'Analyse réseau', 'Supervision', 'Audit de sécurité', 'Kali Linux', 'Pentesting', 'Metasploit', 'Wazuh', 'pfSense', 'IDS/IPS'] },
  { icon: 'infinity', title: 'DevOps & Virtualisation', items: ['Docker', 'Git', 'GitHub', 'Jenkins', 'Ansible', 'Terraform', 'VMware', 'Hyper-V', 'VirtualBox', 'Proxmox'] },
  { icon: 'antenna', title: 'Télécommunications', items: ['Fibre optique', 'FTTH', '2G', '3G', '4G', '5G'] },
  { icon: 'code', title: 'Développement', items: ['HTML', 'CSS', 'JavaScript', 'Python', 'Node.js', 'PHP', 'Laravel', 'MySQL', 'PostgreSQL'] },
  { icon: 'layers', title: 'Bureautique & Gestion de projet', items: ['Word', 'Excel', 'PowerPoint', 'MS Project', 'Trello'] },
]

/**
 * EXPÉRIENCES PROFESSIONNELLES — À COMPLÉTER (stages, emplois, missions).
 * Modèle d'une entrée :
 * {
 *   role: 'Stagiaire administrateur réseaux',
 *   company: 'Nom de l’entreprise',
 *   place: 'Dakar',
 *   period: 'Mars 2025 – Juin 2025',
 *   tasks: ['Mission 1', 'Mission 2'],
 *   tags: ['Cisco', 'Linux'],
 * }
 */
export const experiences = [
  {
    role: 'Stagiaire en Réseaux, Systèmes et Solutions Numériques',
    company: 'GIGA ELECTRONIC SARL',
    place: 'Dakar, Sénégal',
    period: 'Juin 2026 – Novembre 2026 (6 mois)',
    tasks: [
      'Déploiement, configuration et administration de systèmes de gestion de files d’attente (GFA)',
      'Automatisation de la configuration et du déploiement des bornes interactives et des players d’affichage dynamique avec Ansible pour accélérer les mises en production',
      'Réalisation des travaux de câblage réseau, installation sur site et raccordement des équipements connectés',
      'Maintenance préventive/curative, supervision et diagnostic des incidents matériels et réseaux',
    ],
    tags: ['Ansible', 'Automatisation', 'Réseaux', 'Linux', 'Windows Server', 'Supervision'],
  },
  {
    role: 'Stage de Mémoire de Fin de Cycle — Sécurisation des réseaux SDN',
    company: 'École Centrale des Logiciels Libres et des Télécommunications (EC2LT)',
    place: 'Dakar, Sénégal',
    period: 'Août 2025 – Novembre 2025',
    tasks: [
      'Conception d’une architecture SDN expérimentale (contrôleur Ryu, Open vSwitch et conteneurs Docker) et chiffrement TLS/PKI du canal OpenFlow',
      'Analyse des vulnérabilités et simulation d’attaques de falsification de flux (Flow Table Overflow, ARP Poisoning, Packet Injection)',
      'Développement de contre-mesures actives sous Python/Ryu et d’une interface web Flask de supervision en temps réel',
    ],
    tags: ['SDN', 'Ryu', 'Open vSwitch', 'Docker', 'Python', 'Cybersécurité'],
  },
  {
    role: 'Stage de Technicien Supérieur en Réseaux & Télécommunications',
    company: 'École Centrale des Logiciels Libres et des Télécommunications (EC2LT)',
    place: 'Dakar, Sénégal',
    period: 'Août 2024 – Novembre 2024',
    tasks: [
      'Configuration et administration des services réseaux (DNS, DHCP) et segmentation logique par VLAN',
      'Supervision d’infrastructures réseaux et déploiement de services de téléphonie sur IP (VoIP / ToIP)',
      'Analyse de trafic réseau, tests de connectivité et diagnostic des incidents',
    ],
    tags: ['DNS', 'DHCP', 'VLAN', 'Téléphonie IP', 'Supervision', 'Analyse réseau'],
  },
]

/**
 * CERTIFICATIONS — À COMPLÉTER (ex. CCNA, Security+…). Vide = section masquée.
 * Modèle : { name: 'Cisco CCNA', issuer: 'Cisco', year: '2025', url: '' }
 */
export const certifications = []

export const projectCategories = [
  { id: 'all', label: 'Tous les projets', icon: 'folder' },
  { id: 'Cybersécurité & Défense', label: 'Cybersécurité & Défense', icon: 'shield' },
  { id: 'Réseaux & Systèmes', label: 'Réseaux & Systèmes', icon: 'network' },
  { id: 'Télécoms, 5G & Radio', label: 'Télécoms, 5G & Radio', icon: 'antenna' },
  { id: 'DevOps, Virtualisation & Web', label: 'DevOps, Virtualisation & Web', icon: 'infinity' },
]

export const projects = [
  // =========================================================
  // 1. CYBERSÉCURITÉ & DÉFENSE (4 projets)
  // =========================================================
  {
    slug: 'securisation-sdn',
    category: 'Cybersécurité & Défense',
    title: 'Sécurisation des réseaux SDN contre les attaques de falsification de flux',
    short: "Protection d'un réseau défini par logiciel (SDN) sous Ryu et Open vSwitch : chiffrement TLS, simulation d'attaques et supervision temps réel sous Flask.",
    icon: 'shield',
    image: '/img/projet-sdn.svg',
    tags: ['SDN', 'Ryu', 'Open vSwitch', 'Docker', 'Python'],
    sections: [
      {
        title: 'Contexte & objectif',
        text: "Dans un réseau SDN, la séparation entre le plan de contrôle et le plan de données centralise l'intelligence dans le contrôleur mais expose les tables de commutation à des attaques de falsification de flux. Ce projet conçoit un banc d'essai expérimental (contrôleur Ryu, switch virtuel Open vSwitch et hôtes conteneurisés sous Docker) pour analyser ces menaces et déployer des contre-mesures actives.",
      },
      {
        title: 'Scénarios d’attaques simulés',
        list: [
          'Chiffrement du canal de contrôle : analyse des trames OpenFlow en clair sous Wireshark (port 6653) puis sécurisation mutuelle par infrastructure PKI (ovs-pki) et TLSv1.2 (port 6633)',
          'Flow Table Overflow (Saturation de la table de flux) : inondation TCP SYN à adresses sources aléatoires via Hping3 générant près de 20 millions de paquets, provoquant la saturation du datapath OVS, la surcharge CPU du contrôleur Ryu et une perte de 100 % des paquets ICMP',
          'ARP Poisoning (Man-in-the-Middle) : usurpation des associations IP/MAC entre conteneurs via un script Python Scapy (mitm_ftp.py) et interception d’identifiants FTP en clair',
          'Packet Injection Exploiting : injection massive de faux hôtes (adresses MAC forgées 02:de:ad:* via inject.py) pour polluer la topologie SDN et saturer le contrôleur de messages Packet-In',
        ],
      },
      {
        title: 'Contre-mesures & résultats obtenus',
        list: [
          'Protection contre le Flow Table Overflow : développement d’une application Ryu de limitation dynamique des flux par hôte/port couplée à une plateforme web Flask visualisant en temps réel les volumes RX/TX par port et restaurant la connectivité (0 % de perte ICMP)',
          'Détection d’ARP Spoofing : module Ryu (arp_detector.py) mémorisant les couples IP/MAC légitimes et remontant instantanément les alertes d’usurpation sur une interface web Flask de suivi ARP',
          'Neutralisation du Packet Injection : script de défense Ryu (protect.py) surveillant la fréquence des Packet-In par adresse MAC et installant automatiquement une règle OpenFlow DROP (priorité 100) dans OVS avec tableau de bord temps réel des hôtes actifs et bloqués',
        ],
      },
    ],
    stack: ['SDN', 'Ryu', 'Open vSwitch', 'OpenFlow', 'TLS / PKI', 'Docker', 'Python', 'Flask', 'Scapy', 'Hping3', 'Wireshark', 'Kali Linux'],
    links: [],
  },
  {
    slug: 'supervision-siem-wazuh',
    category: 'Cybersécurité & Défense',
    title: 'Supervision avancée & sécurité d’un SI — SIEM Wazuh, Suricata, Prometheus & Grafana',
    short: "Déploiement d'une architecture SOC et d'observabilité : détection d'intrusions (Wazuh, Suricata, VirusTotal), alerting Slack et monitoring temps réel (Prometheus, Grafana).",
    icon: 'shield',
    image: '/img/projet-siem-supervision.svg',
    tags: ['Wazuh', 'Suricata', 'Prometheus', 'Grafana', 'Docker'],
    sections: [
      {
        title: 'Contexte & objectif',
        text: "Mise en place d'une plateforme complète de supervision de sécurité (SIEM) et d'observabilité technique permettant de surveiller en continu un système d'information multi-plateformes (Linux, Windows, Docker, équipements réseaux), de détecter proactivement les cyberattaques et d'alerter les équipes en temps réel.",
      },
      {
        title: 'Détection des menaces & SIEM (Wazuh, Suricata, Slack)',
        list: [
          'Déploiement de Wazuh Server v4.12 (Indexer, Manager, Dashboard) sur Ubuntu 20.04 et enrôlement d’agents Windows 10 Pro et Ubuntu 20.04 avec inventaire et scan automatisé des vulnérabilités (CVE)',
          'Intégration ChatOps avec Slack via Webhooks pour la notification instantanée des alertes de sécurité dans un canal dédié (#supervision)',
          'Preuve de concept (PoC) de détection et réponse active : surveillance d’intégrité des fichiers (FIM), suivi des événements Docker, détection des processus/binaires suspects et commandes malveillantes',
          'Simulation et blocage d’attaques : force brute SSH, injection SQL (SQLi), blocage automatique d’IP malveillantes connues (Active Response), intégration de l’IDS réseau Suricata et suppression automatique de malwares via l’API VirusTotal',
        ],
      },
      {
        title: 'Observabilité & monitoring de performance (Prometheus & Grafana)',
        list: [
          'Installation et sécurisation du serveur Prometheus (service systemd, authentification et chiffrement HTTPS) collectant les métriques d’agents Linux, Windows et Cisco',
          'Création de tableaux de bord Grafana temps réel pour visualiser la charge CPU, la mémoire, le trafic réseau et l’état des conteneurs Docker',
          'Supervision applicative de MySQL et du serveur web Apache2 avec simulation d’une attaque DDoS et analyse visuelle de l’impact sur les ressources',
        ],
      },
    ],
    stack: ['Wazuh', 'SIEM', 'Suricata', 'VirusTotal', 'Slack', 'Prometheus', 'Grafana', 'Docker', 'Linux', 'Windows', 'Apache2', 'MySQL'],
    links: [],
  },
  {
    slug: 'audit-securite-pentesting-durcissement',
    category: 'Cybersécurité & Défense',
    title: 'Audit de sécurité global, pentesting & durcissement d’infrastructures',
    short: 'Audit et remédiation multi-couches : durcissement Linux (Lynis > 85 %), pentesting réseau/web (Nessus, Metasploit, Race Condition), scan Docker (Trivy) et sécurité USBGuard / LUKS.',
    icon: 'shield',
    image: '/img/projet-audit-pentest.svg',
    tags: ['Nessus', 'Metasploit', 'Lynis', 'Trivy', 'Kali Linux'],
    sections: [
      {
        title: 'Contexte & objectif',
        text: "Évaluation offensive et défensive de la posture de sécurité globale d'un système d'information couvrant les couches système, réseau, applicative web, conteneurisée (Docker) et physique, suivie de l'application de mesures correctives concrètes.",
      },
      {
        title: 'Durcissement système Linux (Lynis) & pentesting (Nessus, Metasploit)',
        list: [
          'Audit de sécurité d’un serveur Ubuntu avec Lynis, analyse des vulnérabilités (CVE, CVSS, EPSS) et application de correctifs système permettant de dépasser un score de durcissement de 85 %',
          'Scan de vulnérabilités avec Nessus et exploitation sous Kali Linux / Metasploit sur Metasploitable 2 : Apache Tomcat, Java-RMI, Bind/Reverse Shell (Netcat), RPCBind/NFS, PostgreSQL, MySQL et PHP-CGI (CVE-2012-1823)',
          'Audit applicatif web et remédiation : injections SQL (SQLi), force brute, XSS (filtrage htmlspecialchars), CSRF et téléversement de fichiers non filtrés (File Upload)',
          'Exploitation d’une faille de condition de course (Race Condition) sur le tunnel de retrait d’un site e-commerce via Turbo Intruder (80 requêtes concurrentes) et mise en place de verrous transactionnels',
        ],
      },
      {
        title: 'Sécurité des conteneurs Docker (Trivy) & protection physique (USBGuard, LUKS)',
        list: [
          'Audit d’images Docker (Ubuntu 22.04, stack Docker Compose Nginx + PostgreSQL) avec Trivy : détection de 39 vulnérabilités, remédiation de CVE-2025-3576 (migration Kerberos MD5 vers AES-256) et volumes en lecture seule',
          'Contrôle d’accès physique aux ports USB sous Linux avec USBGuard : politique de blocage par défaut et liste blanche matérielle contre les périphériques malveillants',
          'Chiffrement intégral de supports amovibles USB avec LUKS / cryptsetup pour garantir la confidentialité des données sensibles en cas de perte ou de vol',
        ],
      },
    ],
    stack: ['Audit de sécurité', 'Lynis', 'Nessus', 'Metasploit', 'Turbo Intruder', 'Trivy', 'Docker', 'USBGuard', 'LUKS / cryptsetup', 'Kali Linux', 'Linux', 'PostgreSQL', 'Nginx'],
    links: [],
  },
  {
    slug: 'investigation-forensique-cyberattaque',
    category: 'Cybersécurité & Défense',
    title: 'Investigation numérique (Digital Forensics) & réponse à incident sous Windows',
    short: 'Collecte de preuves intègres, analyse de la mémoire vive (RAM) avec Volatility et investigation forensique d’un disque NTFS sous FTK Imager et Autopsy.',
    icon: 'shield',
    image: '/img/projet-forensic-cyber.svg',
    tags: ['Forensique', 'Volatility', 'FTK Imager', 'Autopsy', 'Windows'],
    sections: [
      {
        title: 'Contexte & méthodologie d’investigation',
        text: "Conduite d'une enquête numérique post-compromission sur un système Windows afin d'identifier l'origine d'une cyberattaque, de reconstituer la chronologie des actions de l'attaquant et d'extraire des preuves recevables tout en garantissant leur intégrité.",
      },
      {
        title: 'Acquisition des preuves & analyse mémoire vive (Volatility)',
        list: [
          'Préparation d’un laboratoire d’analyse isolé, utilisation de bloqueurs en écriture et réalisation du dump de la mémoire RAM ainsi que de la copie bit-à-bit du disque dur (formats Raw / EWF) avec FTK Imager',
          'Analyse du dump mémoire sous Volatility : identification du profil système (imageinfo), inspection des processus actifs et cachés (pslist, pstree, psscan) et détection d’anomalies',
          'Extraction des bibliothèques DLL chargées par processus, analyse des connexions réseau résidentes en RAM et inspection forensique des ruches du registre Windows en mémoire',
        ],
      },
      {
        title: 'Analyse du système de fichiers NTFS, chronologie & IoC',
        list: [
          'Investigation approfondie de l’image disque sous FTK Imager et Autopsy : exploitation de la Master File Table (MFT) et récupération de fichiers effacés',
          'Analyse et corrélation des artefacts Windows (clés de registre de persistance, journaux d’événements Event Logs, horodatages NTFS MACB) pour reconstruire la timeline de l’attaque',
          'Qualification des Indicateurs de Compromission (IoC : empreintes hash de malwares, adresses IP, chemins d’exécution) et rédaction du rapport d’investigation accompagné des mesures de remédiation',
        ],
      },
    ],
    stack: ['Forensique', 'Volatility', 'FTK Imager', 'Autopsy', 'NTFS / MFT', 'Windows', 'Linux'],
    links: [],
  },

  // =========================================================
  // 2. RÉSEAUX & SYSTÈMES (3 projets)
  // =========================================================
  {
    slug: 'administration-cisco-securite',
    category: 'Réseaux & Systèmes',
    title: 'Administration & sécurisation d’infrastructures réseaux Cisco',
    short: 'Conception, durcissement et haute disponibilité de topologies Cisco : authentification AAA RADIUS, VLAN/SVI, routage OSPF, redondance HSRP/VRRP et VPN IPsec.',
    icon: 'network',
    image: '/img/projet-cisco-admin.svg',
    tags: ['Cisco', 'OSPF', 'VLAN', 'VPN', 'AAA / RADIUS'],
    sections: [
      {
        title: 'Contexte & objectif',
        text: "Conception et sécurisation de bout en bout d'une infrastructure réseau d'entreprise sous Cisco IOS à travers 13 travaux pratiques couvrant le contrôle d'accès, la segmentation logique, le routage dynamique, la continuité de service et l'interconnexion chiffrée inter-sites.",
      },
      {
        title: 'Sécurité des accès, commutation & segmentation L2/L3',
        list: [
          'Administration sécurisée des routeurs Cisco en SSH avec authentification centralisée AAA via un serveur RADIUS et gestion des sauvegardes/restaurations de configuration sur serveur TFTP (tftpd-hpa)',
          'Sécurité des ports (Port Security) sur commutateurs : filtrage par adresse MAC, limitation par port et gestion des violations (Protect, Restrict, Shutdown / err-disable)',
          'Segmentation VLAN (802.1Q, ports Access et Trunk), analyse d’isolation sous Wireshark et routage Inter-VLAN par sous-interfaces (Router-on-a-Stick) et commutateur de niveau 3 (SVI)',
          'Mise en œuvre du Port Mirroring (SPAN) pour l’inspection de trafic, du Port Forwarding, des listes de contrôle d’accès (ACL standard et étendue) et de la translation d’adresses (NAT statique, NAT dynamique et PAT)',
        ],
      },
      {
        title: 'Routage dynamique, haute disponibilité & VPN IPsec',
        list: [
          'Déploiement et comparaison des protocoles de routage statique, RIPv2 et OSPF avec analyse de métriques et vérification des chemins empruntés (traceroute)',
          'Continuité de service et redondance de passerelle par défaut via les protocoles HSRP et VRRP avec tests de basculement automatique en cas de panne d’un routeur actif',
          'Interconnexion sécurisée entre deux sites distants (Site A et Site B) par la mise en place d’un tunnel VPN IPsec Site-à-Site (politiques IKE/ISAKMP, listes d’intérêt et Crypto Map)',
        ],
      },
    ],
    stack: ['Cisco', 'SSH', 'AAA / RADIUS', 'TFTP', 'Port Security', 'VLAN', 'Routage', 'OSPF', 'RIP', 'ACL', 'NAT/PAT', 'HSRP / VRRP', 'VPN', 'Wireshark'],
    links: [],
  },
  {
    slug: 'infrastructure-reseaux-systemes-entreprise',
    category: 'Réseaux & Systèmes',
    title: 'Mise en place d’une infrastructure réseaux et systèmes sous Linux (Apache2, FTPS, BIND9, Postfix & Samba 4 AD)',
    short: 'Déploiement et sécurisation de 6 services clés sous Ubuntu : Web Apache2 HTTPS, FTPS vsftpd, DHCP, DNS BIND9, messagerie Postfix/Dovecot et contrôleur de domaine Samba 4.',
    icon: 'server',
    image: '/img/projet-infra-services.svg',
    tags: ['Apache2', 'BIND9', 'Postfix / Dovecot', 'Samba 4', 'FTPS'],
    sections: [
      {
        title: 'Contexte & objectif',
        text: "Mise en place et sécurisation de bout en bout d'une infrastructure réseau et système complète sous Ubuntu Server répondant aux besoins d'une organisation : hébergement web et transfert de fichiers chiffrés, adressage et résolution de noms, messagerie d'entreprise et annuaire centralisé multi-OS.",
      },
      {
        title: 'Services Web HTTPS (Apache2) & transfert de fichiers chiffré (FTPS / vsftpd)',
        list: [
          'Déploiement d’un serveur web Apache2 avec hôte virtuel (mon-site.local), portail d’authentification HTML/CSS/PHP et chiffrement HTTPS (mod_ssl) par certificat auto-signé RSA 2048 bits généré sous OpenSSL (khadama.key / khadama.crt)',
          'Validation de la confidentialité du trafic HTTPS par capture et inspection des échanges chiffrés TLS sous Wireshark',
          'Configuration d’un serveur FTPS (vsftpd) en mode passif avec chiffrement SSL/TLS, gestion d’utilisateurs virtuels isolés dans leurs répertoires personnels (user_configs / chroot) et tests sous FileZilla',
        ],
      },
      {
        title: 'Services réseau DHCP, DNS BIND9 & messagerie Postfix / Dovecot',
        list: [
          'Mise en œuvre d’un serveur DHCP (isc-dhcp-server) distribuant automatiquement les configurations IP, options réseau et réservations statiques aux clients Windows et Linux',
          'Configuration d’un serveur DNS primaire et résolveur avec BIND9 : zones directe (ec2lt.local / licence3.sn) et inverse (in-addr.arpa), enregistrements SOA, A, PTR, CNAME, forwarders externes et validation via dig, nslookup et Wireshark',
          'Déploiement d’un serveur de messagerie complet avec Postfix (SMTP) et Dovecot (IMAP / POP3) au format Maildir, configuration de listes de diffusion (/etc/aliases) et tests d’envoi/réception sous Thunderbird',
        ],
      },
      {
        title: 'Contrôleur de domaine Samba 4 Active Directory (Kerberos, NTP & Winbind)',
        list: [
          'Approvisionnement d’un contrôleur de domaine Samba 4 AD DC (royaume ECOLE.SN), vérification des enregistrements DNS SRV (LDAP / Kerberos), gestion des comptes/groupes et politique de sécurité des mots de passe via samba-tool',
          'Mise en place d’un serveur de temps NTP signé (mssntp) pour synchroniser l’horloge du contrôleur de domaine avec les postes clients',
          'Intégration complète d’un poste Windows 10 et d’un client Ubuntu Linux au domaine Samba 4 (Kerberos krb5, Winbind, nsswitch.conf et création automatique des répertoires personnels via PAM)',
        ],
      },
    ],
    stack: ['Linux', 'Apache2', 'TLS / PKI', 'PHP', 'FTPS', 'vsftpd', 'DHCP', 'BIND9', 'DNS', 'Postfix / Dovecot', 'Samba 4', 'Active Directory', 'Windows', 'Wireshark'],
    links: [],
  },
  {
    slug: 'administration-reseau-windows-server',
    category: 'Réseaux & Systèmes',
    title: 'Administration réseau & services d’entreprise sous Windows Server 2016',
    short: 'Déploiement d’un domaine Active Directory (AD DS, GPO, profils itinérants), services DNS/DHCP, serveur Web IIS, FTPS chiffré TLS et Wi-Fi sécurisé par NPS (RADIUS).',
    icon: 'server',
    image: '/img/projet-windows-server.svg',
    tags: ['Windows Server', 'Active Directory', 'IIS', 'AAA / RADIUS', 'GPO'],
    sections: [
      {
        title: 'Contexte & objectif',
        text: "Conception et déploiement d'une infrastructure réseau centralisée sous Microsoft Windows Server 2016 pour gérer les identités, automatiser l'adressage, héberger les services web/fichiers sécurisés et contrôler l'accès sans fil d'entreprise.",
      },
      {
        title: 'Contrôleur de domaine Active Directory (AD DS), profils itinérants & DNS/DHCP',
        list: [
          'Promotion d’un serveur Windows Server 2016 en contrôleur de domaine (forêt et domaine ghost.sn), structuration en Unités Organisationnelles (OU), gestion des comptes et jonction des postes clients',
          'Mise en place et validation des profils itinérants (Roaming Profiles) sur partage réseau pour conserver l’environnement utilisateur sur n’importe quel poste du domaine',
          'Configuration du serveur DNS (zones de recherche directe et inversée, enregistrements A, PTR, CNAME) et du serveur DHCP (cycle DORA, étendues IP, réservations MAC et plages d’exclusion)',
        ],
      },
      {
        title: 'Serveur Web IIS, FTPS isolé & authentification Wi-Fi par NPS (RADIUS) et GPO',
        list: [
          'Installation du serveur web IIS (Internet Information Services) pour l’hébergement de sites internes et déploiement d’un serveur FTP (modes actif et passif)',
          'Durcissement du service de transfert de fichiers : chiffrement des flux en FTPS (SSL/TLS) et isolation stricte des répertoires de chaque utilisateur',
          'Déploiement du serveur RADIUS Microsoft NPS (Network Policy Server), création de stratégies de groupe (GPO) et configuration d’un point d’accès pour l’authentification Wi-Fi sécurisée des utilisateurs du domaine',
        ],
      },
    ],
    stack: ['Windows Server', 'Active Directory', 'GPO', 'DNS', 'DHCP', 'IIS', 'FTPS', 'TLS / PKI', 'AAA / RADIUS', 'Windows'],
    links: [],
  },

  // =========================================================
  // 3. TÉLÉCOMS, 5G & RADIO (3 projets)
  // =========================================================
  {
    slug: 'reseaux-mobiles-2g-3g-4g-5g',
    category: 'Télécoms, 5G & Radio',
    title: 'Déploiement de réseaux mobiles cellulaires (2G GSM, 3G UMTS, 4G LTE privé srsRAN & 5G SA Open5GS)',
    short: 'Programmation de cartes SIM/USIM, mise en œuvre d’un réseau GSM/3G sous Osmocom, déploiement d’un réseau 4G LTE privé par radio logicielle (srsRAN / USRP) et cœur 5G Standalone (Open5GS & UERANSIM).',
    icon: 'antenna',
    image: '/img/projet-reseaux-mobiles-5g.svg',
    tags: ['5G', '4G', 'Open5GS', 'srsRAN', 'Osmocom'],
    sections: [
      {
        title: 'Contexte & ingénierie des réseaux cellulaires (2G à 5G)',
        text: "Étude approfondie de l'évolution des architectures de téléphonie mobile publiques et privées (2G GSM, 2.5G GPRS, 2.75G EDGE, 3G UMTS, 4G LTE/EPC et 5G NSA/SA), accompagnée du déploiement pratique de cœurs de réseaux mobiles open-source et de cartes SIM/USIM.",
      },
      {
        title: 'Programmation SIM/USIM & réseau 2G/3G avec Osmocom',
        list: [
          'Étude de la couverture cellulaire (Macro, Micro, Pico, Femtocellules), du multiplexage radio (FDMA, TDMA, CDMA), de la mobilité (Handover, Roaming) et des identités (IMSI MCC 608 / MNC, MSISDN, IMEI, TMSI)',
          'Programmation de cartes SIM et USIM (2G/3G/4G/5G) : configuration de l’IMSI, du MSISDN, du code PIN, de la clé secrète Ki, de l’OP/OPc et des algorithmes d’authentification XOR et Milenage',
          'Déploiement d’un réseau GSM/3G avec la suite Osmocom : administration de la base HLR (OsmoHLR), enregistrement des abonnés sur le MSC/VLR, établissement d’appels vocaux (commutation de circuits) et envoi de SMS',
        ],
      },
      {
        title: 'Réseau privé 4G LTE (srsRAN + SDR USRP) & réseau 5G Standalone (Open5GS + UERANSIM)',
        list: [
          'Mise en place d’un réseau mobile privé 4G LTE complet avec la suite srsRAN : cœur de réseau EPC (epc.conf : MME, HSS user_db.csv, SGW/PGW), station de base eNodeB (enb.conf) et terminal UE (ue.conf) isolé par namespace réseau (ip netns ue1)',
          'Interfaçage radio 4G par canal virtuel ZeroMQ (ZMQ) et par radio logicielle matérielle SDR USRP (compilation des pilotes UHD), avec réalisation d’un transfert intercellulaire (Handover intra-eNB) sous GNU Radio Companion',
          'Déploiement d’une architecture 5G Standalone (5G SA) sous Ubuntu : configuration du cœur 5GC Open5GS (AMF sur interface N2/NGAP, SMF, AUSF, UPF) et interconnexion avec le simulateur radio gNodeB et terminal UE UERANSIM',
        ],
      },
    ],
    stack: ['5G', '4G', '3G', '2G', 'Open5GS', 'UERANSIM', 'srsRAN', 'SDR / USRP', 'Osmocom', 'SIM / USIM', 'Linux'],
    links: [],
  },
  {
    slug: 'telephonie-ip-asterisk-webrtc',
    category: 'Télécoms, 5G & Radio',
    title: 'Plateforme de Téléphonie sur IP (ToIP), WebRTC & applications vocales sous Asterisk',
    short: 'Déploiement d’un IPBX Asterisk complet : services vocaux d’entreprise (IVR, centre d’appels, conférence), WebRTC, administration CRUD MySQL/PHP et applications ARI.',
    icon: 'antenna',
    image: '/img/projet-toip-asterisk.svg',
    tags: ['Asterisk', 'WebRTC', 'SIP / RTP', 'MySQL', 'PHP'],
    sections: [
      {
        title: 'Contexte & objectif',
        text: "Conception et déploiement d'une architecture complète de Téléphonie sur IP (ToIP) sous Ubuntu 20.04 reposant sur l'IPBX open-source Asterisk, intégrant les services vocaux avancés d'entreprise, la communication temps réel par navigateur (WebRTC), l'administration dynamique en base de données et le développement d'applications vocales métiers.",
      },
      {
        title: 'Cœur IPBX Asterisk, services avancés & WebRTC',
        list: [
          'Compilation et configuration d’Asterisk (sip.conf, extensions.conf), étude de bande passante et des codecs audio/vidéo (G.711, G.729, Opus, VP8, H.264) et analyse des flux SIP, RTP, SDP et RTCP sous Wireshark',
          'Mise en œuvre des services téléphoniques d’entreprise : messagerie vocale (Voicemail), ponts de conférence, centre d’appels (files d’attente), serveur vocal interactif (IVR), musique d’attente, transfert et parking d’appels',
          'Intégration WebRTC (mécanismes NAT : ICE, STUN, TURN) avec déploiement, personnalisation de l’interface d’authentification et tests de conférences multi-utilisateurs sur ctxPhone et Cyber Mega Phone',
        ],
      },
      {
        title: 'Administration dynamique MySQL/PHP & applications vocales (API ARI)',
        list: [
          'Interfaçage d’Asterisk avec MySQL et développement d’une application web CRUD en PHP permettant d’inscrire/gérer les utilisateurs SIP et WebRTC et de consulter l’historique détaillé des appels (historique.php)',
          'Développement d’applications vocales interactives via l’API ARI (Asterisk REST Interface) : service de consultation vocale de solde en temps réel par composition d’un numéro court',
          'Conception d’un système vocal de santé publique permettant aux mères de consulter la date de vaccination de leur enfant et déclenchant des campagnes d’appels sortants automatiques de rappel',
        ],
      },
    ],
    stack: ['Asterisk', 'SIP / RTP', 'WebRTC', 'API ARI', 'MySQL', 'PHP', 'Linux', 'Wireshark'],
    links: [],
  },
  {
    slug: 'ingenierie-telecoms-rtl-sdr-adsb',
    category: 'Télécoms, 5G & Radio',
    title: 'Ingénierie des systèmes de télécommunications, radio logicielle (RTL-SDR) & sécurité Wi-Fi',
    short: 'Analyse spectrale sous GQRX, détection des fréquences GSM opérateurs (kalibrate-rtl), suivi radar d’avions en temps réel (dump1090 ADS-B) et audit Wi-Fi (Aircrack-ng).',
    icon: 'antenna',
    image: '/img/projet-telecoms-sdr-adsb.svg',
    tags: ['RTL-SDR', 'GQRX', 'dump1090 (ADS-B)', 'kalibrate-rtl', 'Aircrack-ng'],
    sections: [
      {
        title: 'Contexte & ingénierie des systèmes de télécommunications',
        text: "Étude des systèmes de transmission (signaux analogiques/numériques, modulations AM/FM/PM, ASK/FSK/PSK et OFDMA, fibre optique monomode/multimode, Li-Fi et systèmes d'antennes SISO/MIMO 8x8), complétée par des travaux pratiques d'exploration du spectre radiofréquence par radio logicielle (SDR) et d'audit de réseaux sans fil.",
      },
      {
        title: 'Récepteur RTL-SDR & analyse spectrale en temps réel sous GQRX',
        list: [
          'Mise en œuvre d’un dongle DVB-T2 (puce RTL2832U & R820T2) sous Linux : compilation des pilotes Osmocom (rtl-sdr via CMake), blacklistage du module noyau TV numérique (dvb_usb_rtl28xxu) et validation matérielle (rtl_test)',
          'Configuration de GQRX (GNU Radio) pour visualiser le spectre radio en temps réel (spectrogramme waterfall) et analyser différentes bandes : FM (87–108 MHz), VHF/UHF, bande aviation (118–136 MHz) et transmissions numériques (PSK, RTTY)',
        ],
      },
      {
        title: 'Scan des fréquences GSM (kalibrate-rtl), radar aérien ADS-B (dump1090) & audit Wi-Fi',
        list: [
          'Détection des fréquences des opérateurs mobiles au Sénégal : compilation et utilisation de kalibrate-rtl (kal) pour scanner les stations de base sur la bande GSM 900 MHz',
          'Suivi du trafic aérien en temps réel : compilation et déploiement de dump1090 (--interactive --net) pour capter et décoder les signaux transpondeurs ADS-B (1090 MHz) des avions en vol',
          'Audit de sécurité des réseaux sans fil IEEE 802.11 (WPA / WPA2 / WPA3) : passage de l’interface en mode Monitor, capture du handshake WPA2 après désauthentification et test de robustesse du mot de passe avec Aircrack-ng',
        ],
      },
    ],
    stack: ['RTL-SDR', 'GQRX', 'dump1090 (ADS-B)', 'kalibrate-rtl', 'Aircrack-ng', 'MIMO / RF', 'Fibre optique', 'Wi-Fi / WPA2 / WPA3', 'Kali Linux', 'Linux'],
    links: [],
  },

  // =========================================================
  // 4. DEVOPS, VIRTUALISATION & WEB (3 projets)
  // =========================================================
  {
    slug: 'iac-automatisation-netdevops',
    category: 'DevOps, Virtualisation & Web',
    title: 'Programmation des infrastructures (IaC) & pipeline NetDevOps CI/CD',
    short: 'Automatisation multi-OS avec Ansible, équilibrage de charge HAProxy, provisionnement de VM sous Terraform et déploiement réseau continu GitLab CI/CD sous GNS3.',
    icon: 'infinity',
    image: '/img/projet-iac-netdevops.svg',
    tags: ['Ansible', 'Terraform', 'GitLab CI/CD', 'HAProxy', 'GNS3'],
    sections: [
      {
        title: 'Contexte & objectif',
        text: "Mise en pratique des principes d'Infrastructure as Code (idempotence, approche déclarative et versionnement) pour automatiser l'administration de serveurs hétérogènes, le provisionnement de machines virtuelles, la haute disponibilité web et le déploiement continu d'équipements réseaux Cisco.",
      },
      {
        title: 'Automatisation Ansible, Load Balancing HAProxy & Terraform',
        list: [
          'Administration centralisée par playbooks Ansible : structuration d’inventaires et gestion à distance de nœuds Linux (SSH) et Windows (WinRM / SSH) — utilisateurs, groupes, permissions et services',
          'Déploiement automatisé d’une architecture d’équilibrage de charge comprenant un nœud frontal HAProxy (configuré par template Jinja2) répartissant le trafic vers deux serveurs backends Apache2',
          'Provisionnement déclaratif de machines virtuelles locales sous VirtualBox à l’aide de Terraform (HCL) et étude comparative des outils IaC (Terraform, Ansible, Puppet, Chef)',
        ],
      },
      {
        title: 'Pipeline NetDevOps CI/CD (GitLab Runner + Ansible + GNS3)',
        list: [
          'Conception d’une topologie réseau commutée sous GNS3 intégrant des switches Cisco, la segmentation par VLANs et l’agrégation sur liens Trunk',
          'Mise en place d’un serveur GitLab et configuration de GitLab Runner pour orchestrer l’exécution automatique des playbooks réseau via un pipeline .gitlab-ci.yml',
          'Validation du déploiement continu en production : chaque modification poussée sur le dépôt Git met à jour et vérifie automatiquement la configuration des équipements Cisco',
        ],
      },
    ],
    stack: ['Ansible', 'Terraform', 'GitLab CI/CD', 'HAProxy', 'Apache2', 'GNS3', 'Cisco', 'VLAN', 'VirtualBox', 'Linux', 'Windows', 'SSH'],
    links: [],
  },
  {
    slug: 'virtualisation-conteneurisation-kvm-lxd-docker',
    category: 'DevOps, Virtualisation & Web',
    title: 'Architecture de virtualisation & conteneurisation (KVM/Libvirt, Hyper-V, LXC/LXD & Docker Compose)',
    short: 'Déploiement d’hyperviseurs Type 1/2 (KVM, Hyper-V, VirtualBox, WSL 2), accès distant (RDP, xrdp, TightVNC, noVNC) et conteneurisation (LXC/LXD sous ZFS & stacks Docker Compose).',
    icon: 'server',
    image: '/img/projet-virtualisation-conteneurs.svg',
    tags: ['Docker Compose', 'KVM / Libvirt', 'LXC / LXD', 'Hyper-V', 'VirtualBox'],
    sections: [
      {
        title: 'Contexte & objectif',
        text: "Mise en œuvre comparée des technologies de virtualisation matérielle (hyperviseurs de type 1 et 2), de sous-systèmes intégrés et de conteneurisation système et applicative, accompagnée du déploiement de protocoles d'administration graphique à distance.",
      },
      {
        title: 'Hyperviseurs (KVM/QEMU, Hyper-V, VirtualBox, WSL 2) & accès distant (RDP, VNC, noVNC)',
        list: [
          'Déploiement de KVM / QEMU et Libvirt sous Ubuntu : activation VT-x/AMD-V imbriquée, gestion du commutateur virtuel NAT (virbr0 / dnsmasq) et création de VM via Virt-Manager et en CLI (virsh, définition XML ubuntu-vm.xml, disques qcow2 et pont br0)',
          'Mise en œuvre de Microsoft Hyper-V, d’Oracle VirtualBox (avec Guest Additions et partage automatique) et du sous-système WSL 2 (déploiement natif d’Ubuntu 22.04 et Kali Linux sous Windows)',
          'Configuration des protocoles de bureau à distance : RDP sous Windows, xrdp multi-sessions sous Linux (port 3389, client Vinagre), serveur TightVNC (bureau XFCE4) et proxy web HTML5 noVNC accessible depuis un navigateur',
        ],
      },
      {
        title: 'Conteneurisation système (LXC / LXD) & orchestration applicative (Docker & Docker Compose)',
        list: [
          'Mise en place de l’hyperviseur de conteneurs système LXC / LXD avec stockage ZFS (lxd init), déploiement d’instances Linux isolées, connexion SSH par clés et gestion via LXD UI',
          'Administration Docker sous Ubuntu : création d’images personnalisées (docker commit), configuration d’un réseau bridge isolé (mon_pont 172.18.0.0/16) et tests de connectivité inter-conteneurs',
          'Orchestration multi-conteneurs avec Docker Compose : rédaction d’un fichier docker-compose.yml déployant une stack complète WordPress + MySQL + phpMyAdmin',
        ],
      },
    ],
    stack: ['Docker', 'Docker Compose', 'KVM / Libvirt', 'LXC / LXD', 'Hyper-V', 'VirtualBox', 'WSL 2', 'RDP / VNC / noVNC', 'Linux', 'Windows', 'MySQL'],
    links: [],
  },
  {
    slug: 'jumelles-store',
    category: 'DevOps, Virtualisation & Web',
    title: 'Jumelles Store — site e-commerce de sacs et de chaussures',
    short: 'Boutique en ligne complète : catalogue, panier, commande confirmée sur WhatsApp, back-office et paiement Wave / Orange Money.',
    icon: 'cart',
    image: '/img/projet-jumelles-store.jpg',
    tags: ['Vue.js 3', 'Node.js', 'PostgreSQL', 'Docker'],
    sections: [
      {
        title: 'Le projet',
        text: 'Conception et développement d’une plateforme e-commerce pour une boutique sénégalaise de sacs et de chaussures pour femmes, pensée d’abord pour le mobile.',
      },
      {
        title: 'Fonctionnalités',
        list: [
          'Catalogue de sacs et de chaussures avec fiches produits (coloris, pointures)',
          'Panier persistant et tunnel de commande validé côté serveur',
          'Confirmation de la commande directement sur WhatsApp',
          'Règlement par Wave ou Orange Money ; modèle de transactions Wave / Orange Money prévu pour l’intégration des API',
          'Back-office d’administration : produits, photos, commandes',
        ],
      },
      {
        title: 'Architecture & sécurité',
        list: [
          'Frontend Vue.js 3 (Composition API, Pinia, Vue Router, Tailwind CSS)',
          'API REST Node.js / Express en TypeScript',
          'Base PostgreSQL 16 avec verrouillage transactionnel des stocks',
          'Stockage des photos sur MinIO (S3) et vérification des fichiers envoyés',
          'Authentification par cookie HttpOnly et Keycloak (OIDC), politique de sécurité du contenu (CSP)',
          'Déploiement conteneurisé avec Docker Compose et Nginx',
        ],
      },
    ],
    stack: ['Vue.js 3', 'Pinia', 'Tailwind CSS', 'Node.js', 'Express', 'TypeScript', 'PostgreSQL', 'MinIO', 'Keycloak', 'Docker', 'Nginx'],
    links: [{ label: 'Code source sur GitHub', url: 'https://github.com/khadamasy/jumelles-store' }],
  },
  {
    slug: 'evens',
    category: 'DevOps, Virtualisation & Web',
    title: 'EVENS — Plateforme de découverte, réservation et gestion d’événements',
    short: 'Application web déployée en ligne permettant de découvrir, réserver et organiser des événements avec filtrage par catégorie, billetterie et espace organisateur.',
    icon: 'calendar',
    image: '/img/projet-evens.svg',
    tags: ['React', 'Node.js', 'JavaScript', 'Render'],
    sections: [
      {
        title: 'Le projet',
        text: 'EVENS est une plateforme web moderne dédiée à la découverte, la réservation et l’organisation d’événements d’exception (conférences, concerts, ateliers, rencontres professionnelles).',
      },
      {
        title: 'Fonctionnalités principales',
        list: [
          'Catalogue d’événements interactif avec recherche et filtrage par catégorie, date et lieu',
          'Fiches détaillées des événements et réservation / inscription en ligne',
          'Espace organisateur permettant de créer, publier et gérer ses événements et ses participants',
          'Interface responsive pensée pour mobile, tablette et ordinateur, déployée en production sur Render',
        ],
      },
    ],
    stack: ['React', 'JavaScript', 'Node.js', 'HTML', 'CSS', 'Render'],
    links: [
      { label: 'Voir le site en ligne', url: 'https://evens-iqik.onrender.com/evenements' },
    ],
  },
]

export const education = [
  {
    degree: 'Licence en Télécommunications et Réseaux',
    school: 'École Centrale des Logiciels Libres et des Télécommunications (EC2LT) · Dakar, Sénégal',
    period: '2022 – 2025',
    mention: 'Mention Très Bien',
    speciality: 'Spécialité Cybersécurité et DevOps',
    domains: ['Réseaux informatiques', 'Télécommunications', 'Cybersécurité', 'DevOps', 'Administration systèmes'],
  },
  {
    degree: 'Licence 1 en Physique-Chimie',
    school: 'Université Cheikh Anta Diop de Dakar (UCAD) · Dakar, Sénégal',
    period: '2021 – 2022',
    mention: '',
    speciality: 'Sciences Physiques & Chimiques',
    domains: ['Physique', 'Chimie', 'Mathématiques'],
  },
  {
    degree: 'Baccalauréat Scientifique — Série S2',
    school: 'Lycée de Pikine / EST · Dakar, Sénégal',
    period: '2019 – 2020',
    mention: '',
    speciality: 'Série Scientifique (S2)',
    domains: ['Sciences expérimentales', 'Physique-Chimie', 'Mathématiques'],
  },
]

export const nav = [
  { id: 'accueil', label: 'Accueil', icon: 'layers' },
  { id: 'a-propos', label: 'À propos', icon: 'user' },
  { id: 'competences', label: 'Compétences', icon: 'code' },
  { id: 'experiences', label: 'Expériences', icon: 'briefcase' },
  { id: 'projets', label: 'Projets', icon: 'folder' },
  { id: 'formation', label: 'Formation', icon: 'graduation' },
  { id: 'contact', label: 'Contact', icon: 'mail' },
]
