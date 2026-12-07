/**
 * ENGLISH PORTFOLIO CONTENT — Khadama SY
 * Mirrors src/data/profile.js for seamless FR / EN switching.
 */

export const profile = {
  name: 'Khadama SY',
  initials: 'KS',
  title: 'Cybersecurity & DevOps',
  headline: 'Telecommunications and Networks graduate, specializing in Cybersecurity and DevOps.',
  roles: ['Computer Networks', 'Cybersecurity', 'DevOps', 'Telecommunications', 'Systems Administration'],

  photo: '/img/khadama-sy.jpg',
  cv: '/cv/CV-Khadama-SY.pdf',

  email: 'sykhadama@gmail.com',
  phone: '+221 77 670 02 93',
  location: '',
  github: 'https://github.com/khadamasy',
  linkedin: 'https://www.linkedin.com/in/khadama-sy-52a7a8251/',

  formEndpoint: '',
}

export const about = {
  paragraphs: [
    'Holder of a Bachelor’s degree in Telecommunications and Networks from EC2LT Dakar (class of 2024–2025, First-Class Honors / Mention Très Bien), I specialize in cybersecurity and DevOps.',
    'My background covers computer networks, telecommunications, cybersecurity, and systems administration. I enjoy designing reliable infrastructures, automating them, and securing them end to end.',
  ],
  facts: [
    { icon: 'graduation', label: 'Degree', value: 'B.Sc. Telecommunications & Networks' },
    { icon: 'shield', label: 'Specialty', value: 'Cybersecurity & DevOps' },
    { icon: 'award', label: 'Honors', value: 'First-Class (Très Bien)' },
    { icon: 'building', label: 'Institution', value: 'EC2LT Dakar' },
  ],
}

export const skills = [
  { icon: 'network', title: 'Networking', items: ['Cisco', 'TCP/IP', 'LAN/WAN', 'Routing', 'Switching', 'VLAN', 'RIP', 'OSPF', 'Wireshark', 'Zabbix'] },
  { icon: 'server', title: 'Systems', items: ['Ubuntu', 'Linux', 'Windows', 'Active Directory', 'SSH', 'Windows & Linux Installation', 'Dual-Boot Setup', 'Windows System Repair', 'PC Hardware Replacement'] },
  { icon: 'shield', title: 'Cybersecurity', items: ['Firewall', 'VPN', 'Network Analysis', 'Monitoring', 'Security Audit', 'Kali Linux', 'Pentesting', 'Metasploit', 'Wazuh', 'pfSense', 'IDS/IPS'] },
  { icon: 'infinity', title: 'DevOps & Virtualization', items: ['Docker', 'Git', 'GitHub', 'Jenkins', 'Ansible', 'Terraform', 'VMware', 'Hyper-V', 'VirtualBox', 'Proxmox'] },
  { icon: 'antenna', title: 'Telecommunications', items: ['Optical Fiber', 'FTTH', '2G', '3G', '4G', '5G'] },
  { icon: 'code', title: 'Development', items: ['HTML', 'CSS', 'JavaScript', 'Python', 'Node.js', 'PHP', 'Laravel', 'MySQL', 'PostgreSQL'] },
  { icon: 'layers', title: 'Office & Project Management', items: ['Word', 'Excel', 'PowerPoint', 'MS Project', 'Trello'] },
]

export const experiences = [
  {
    role: 'Networks, Systems & Digital Solutions Intern',
    company: 'GIGA ELECTRONIC SARL',
    place: 'Dakar, Senegal',
    period: 'June 2026 – November 2026 (6 months)',
    tasks: [
      'Deployment, configuration, and administration of Queue Management Systems (QMS / GFA)',
      'Automated configuration and deployment of interactive kiosks and digital signage players using Ansible to accelerate rollouts',
      'Network cabling, on-site installation, and interconnection of networked equipment',
      'Preventive/corrective maintenance, monitoring, and troubleshooting of hardware and network incidents',
    ],
    tags: ['Ansible', 'Automation', 'Networking', 'Linux', 'Windows Server', 'Monitoring'],
  },
  {
    role: 'Final-Year Thesis Internship — Securing SDN Networks',
    company: 'École Centrale des Logiciels Libres et des Télécommunications (EC2LT)',
    place: 'Dakar, Senegal',
    period: 'August 2025 – November 2025',
    tasks: [
      'Designed an experimental SDN testbed (Ryu controller, Open vSwitch, and Docker containers) with TLS/PKI encryption on the OpenFlow control channel',
      'Analyzed vulnerabilities and simulated flow falsification attacks (Flow Table Overflow, ARP Poisoning, Packet Injection)',
      'Built active countermeasures in Python/Ryu paired with a real-time Flask web monitoring interface',
    ],
    tags: ['SDN', 'Ryu', 'Open vSwitch', 'Docker', 'Python', 'Cybersecurity'],
  },
  {
    role: 'Senior Networks & Telecommunications Technician Intern',
    company: 'École Centrale des Logiciels Libres et des Télécommunications (EC2LT)',
    place: 'Dakar, Senegal',
    period: 'August 2024 – November 2024',
    tasks: [
      'Configured and administered core network services (DNS, DHCP) and logical VLAN segmentation',
      'Monitored network infrastructures and deployed IP Telephony (VoIP / ToIP) services',
      'Performed network traffic analysis, connectivity testing, and incident diagnostics',
    ],
    tags: ['DNS', 'DHCP', 'VLAN', 'IP Telephony', 'Monitoring', 'Network Analysis'],
  },
]

export const certifications = []

export const projectCategories = [
  { id: 'all', label: 'All projects', icon: 'folder' },
  { id: 'Cybersecurity & Defense', label: 'Cybersecurity & Defense', icon: 'shield' },
  { id: 'Networks & Systems', label: 'Networks & Systems', icon: 'network' },
  { id: 'Telecoms, 5G & Radio', label: 'Telecoms, 5G & Radio', icon: 'antenna' },
  { id: 'DevOps, Virtualization & Web', label: 'DevOps, Virtualization & Web', icon: 'infinity' },
]

export const projects = [
  {
    slug: 'securisation-sdn',
    category: 'Cybersecurity & Defense',
    title: 'Securing SDN Networks Against Flow Falsification Attacks',
    short: 'Protecting a Software-Defined Network (SDN) using Ryu and Open vSwitch: TLS encryption, attack simulations, and real-time Flask monitoring.',
    icon: 'shield',
    image: '/img/projet-sdn.svg',
    tags: ['SDN', 'Ryu', 'Open vSwitch', 'Docker', 'Python'],
    sections: [
      {
        title: 'Context & Objective',
        text: 'In an SDN architecture, separating the control plane from the data plane centralizes network intelligence in the controller but exposes switch flow tables to falsification attacks. This project builds an experimental testbed (Ryu controller, Open vSwitch virtual switch, and Dockerized hosts) to analyze these threats and deploy active countermeasures.',
      },
      {
        title: 'Simulated Attack Scenarios',
        list: [
          'Control channel encryption: captured cleartext OpenFlow frames with Wireshark (port 6653), then secured mutual authentication using PKI (ovs-pki) and TLSv1.2 (port 6633)',
          'Flow Table Overflow: TCP SYN flood with spoofed source IPs via Hping3 (~20M packets), saturating the OVS datapath, overloading Ryu CPU, and causing 100% ICMP packet loss',
          'ARP Poisoning (Man-in-the-Middle): spoofed IP/MAC mappings between containers via a Python Scapy script (mitm_ftp.py) to intercept cleartext FTP credentials',
          'Packet Injection Exploiting: injected massive fake hosts (forged MACs 02:de:ad:* via inject.py) to poison SDN topology and flood the controller with Packet-In messages',
        ],
      },
      {
        title: 'Countermeasures & Results',
        list: [
          'Flow Table Overflow mitigation: developed a Ryu dynamic flow-limiting app per host/port coupled with a real-time Flask RX/TX dashboard, restoring full connectivity (0% ICMP loss)',
          'ARP Spoofing detection: built a Ryu module (arp_detector.py) tracking legitimate IP/MAC pairs and pushing real-time spoofing alerts to a Flask ARP monitoring UI',
          'Packet Injection neutralization: implemented a Ryu defense script (protect.py) monitoring Packet-In rates per MAC and automatically installing OpenFlow DROP rules (priority 100) in OVS with a live blocked-hosts dashboard',
        ],
      },
    ],
    stack: ['SDN', 'Ryu', 'Open vSwitch', 'OpenFlow', 'TLS / PKI', 'Docker', 'Python', 'Flask', 'Scapy', 'Hping3', 'Wireshark', 'Kali Linux'],
    links: [],
  },
  {
    slug: 'supervision-siem-wazuh',
    category: 'Cybersecurity & Defense',
    title: 'Advanced IS Monitoring & Security — Wazuh SIEM, Suricata, Prometheus & Grafana',
    short: 'SOC & observability stack: intrusion detection (Wazuh, Suricata, VirusTotal), Slack alerting, and real-time metrics monitoring (Prometheus, Grafana).',
    icon: 'shield',
    image: '/img/projet-siem-supervision.svg',
    tags: ['Wazuh', 'Suricata', 'Prometheus', 'Grafana', 'Docker'],
    sections: [
      {
        title: 'Context & Objective',
        text: 'Built a full Security Information & Event Management (SIEM) and technical observability platform to continuously monitor a multi-platform IT infrastructure (Linux, Windows, Docker, network devices), proactively detect cyberattacks, and alert teams in real time.',
      },
      {
        title: 'Threat Detection & SIEM (Wazuh, Suricata, Slack)',
        list: [
          'Deployed Wazuh Server v4.12 (Indexer, Manager, Dashboard) on Ubuntu 20.04 and enrolled Windows 10 Pro and Ubuntu 20.04 agents with automated CVE vulnerability scanning',
          'Integrated Slack ChatOps via Incoming Webhooks for instant security alert notifications in a dedicated channel (#supervision)',
          'Detection & Active Response PoC: File Integrity Monitoring (FIM), Docker event tracking, unauthorized process/binary detection, and malicious command auditing',
          'Attack simulation & automated defense: SSH brute-force, SQL injection (SQLi), automated blocking of known malicious IPs (Active Response), Suricata network IDS integration, and automated malware removal via the VirusTotal API',
        ],
      },
      {
        title: 'Observability & Performance Monitoring (Prometheus & Grafana)',
        list: [
          'Installed and hardened Prometheus (systemd service, authentication, and HTTPS encryption) scraping metrics from Linux, Windows, and Cisco targets',
          'Built real-time Grafana dashboards tracking CPU load, memory, network traffic, and Docker container health',
          'Monitored MySQL and Apache2 services, including a DDoS simulation with live visual impact analysis on dashboards',
        ],
      },
    ],
    stack: ['Wazuh', 'SIEM', 'Suricata', 'VirusTotal', 'Slack', 'Prometheus', 'Grafana', 'Docker', 'Linux', 'Windows', 'Apache2', 'MySQL'],
    links: [],
  },
  {
    slug: 'audit-securite-pentesting-durcissement',
    category: 'Cybersecurity & Defense',
    title: 'Comprehensive Security Audit, Pentesting & Infrastructure Hardening',
    short: 'Multi-layer audit & remediation: Linux hardening (Lynis > 85%), network/web pentesting (Nessus, Metasploit, Race Condition), Docker scanning (Trivy), and USBGuard / LUKS.',
    icon: 'shield',
    image: '/img/projet-audit-pentest.svg',
    tags: ['Nessus', 'Metasploit', 'Lynis', 'Trivy', 'Kali Linux'],
    sections: [
      {
        title: 'Context & Objective',
        text: 'Offensive and defensive assessment of an information system’s security posture across OS, network, web application, container (Docker), and physical layers, followed by concrete remediation.',
      },
      {
        title: 'Linux Hardening (Lynis) & Pentesting (Nessus, Metasploit)',
        list: [
          'Audited an Ubuntu server with Lynis, analyzed CVE/CVSS/EPSS findings, and applied system hardening to raise the security score above 85%',
          'Ran Nessus vulnerability scans and exploited Metasploitable 2 from Kali Linux / Metasploit: Apache Tomcat, Java-RMI, Bind/Reverse Shells (Netcat), RPCBind/NFS, PostgreSQL, MySQL, and PHP-CGI (CVE-2012-1823)',
          'Web application audit & fixes: SQL Injection (SQLi), brute-force, XSS (htmlspecialchars sanitization), CSRF, and unrestricted File Upload',
          'Exploited a Race Condition vulnerability on an e-commerce withdrawal flow using Turbo Intruder (80 concurrent requests) and implemented transactional locking',
        ],
      },
      {
        title: 'Docker Container Security (Trivy) & Physical Protection (USBGuard, LUKS)',
        list: [
          'Scanned Docker images (Ubuntu 22.04, Nginx + PostgreSQL Compose stack) with Trivy: detected 39 vulnerabilities, remediated CVE-2025-3576 (Kerberos MD5 to AES-256), and enforced read-only volumes',
          'Enforced physical USB port access control on Linux with USBGuard using a strict default-block policy and hardware allowlist',
          'Encrypted removable USB storage with LUKS / cryptsetup to protect sensitive data against loss or theft',
        ],
      },
    ],
    stack: ['Security Audit', 'Lynis', 'Nessus', 'Metasploit', 'Turbo Intruder', 'Trivy', 'Docker', 'USBGuard', 'LUKS / cryptsetup', 'Kali Linux', 'Linux', 'PostgreSQL', 'Nginx'],
    links: [],
  },
  {
    slug: 'investigation-forensique-cyberattaque',
    category: 'Cybersecurity & Defense',
    title: 'Digital Forensics & Post-Incident Response on Windows',
    short: 'Forensically sound evidence acquisition, RAM memory analysis with Volatility, and NTFS disk investigation using FTK Imager and Autopsy.',
    icon: 'shield',
    image: '/img/projet-forensic-cyber.svg',
    tags: ['Forensics', 'Volatility', 'FTK Imager', 'Autopsy', 'Windows'],
    sections: [
      {
        title: 'Context & Investigation Methodology',
        text: 'Conducted a post-compromise digital forensics investigation on a Windows machine to determine the attack vector, reconstruct the attacker timeline, and extract court-admissible evidence while preserving integrity.',
      },
      {
        title: 'Evidence Acquisition & Memory Analysis (Volatility)',
        list: [
          'Prepared an isolated forensics lab, applied write-blocking, and acquired both RAM dumps and bit-for-bit disk images (Raw / EWF) using FTK Imager',
          'Analyzed the memory dump with Volatility: OS profile identification (imageinfo), active/hidden process inspection (pslist, pstree, psscan), and anomaly detection',
          'Extracted loaded DLLs per process, active network sockets in RAM, and Windows Registry hives directly from memory',
        ],
      },
      {
        title: 'NTFS Disk Analysis, Timeline & Indicators of Compromise (IoC)',
        list: [
          'Deep disk investigation with FTK Imager and Autopsy: Master File Table (MFT) parsing and recovery of deleted files',
          'Correlated Windows artifacts (persistence Registry keys, Event Logs, NTFS MACB timestamps) to rebuild the complete attack timeline',
          'Documented Indicators of Compromise (malware hashes, attacker IPs, execution paths) and produced a remediation report',
        ],
      },
    ],
    stack: ['Forensics', 'Volatility', 'FTK Imager', 'Autopsy', 'NTFS / MFT', 'Windows', 'Linux'],
    links: [],
  },
  {
    slug: 'administration-cisco-securite',
    category: 'Networks & Systems',
    title: 'Cisco Network Infrastructure Administration & Security',
    short: 'Design, hardening, and high availability of Cisco topologies: AAA RADIUS authentication, VLAN/SVI, OSPF routing, HSRP/VRRP redundancy, and IPsec VPN.',
    icon: 'network',
    image: '/img/projet-cisco-admin.svg',
    tags: ['Cisco', 'OSPF', 'VLAN', 'VPN', 'AAA / RADIUS'],
    sections: [
      {
        title: 'Context & Objective',
        text: 'End-to-end design and hardening of an enterprise Cisco IOS network infrastructure across 13 hands-on labs covering access control, logical segmentation, dynamic routing, high availability, and encrypted site-to-site interconnection.',
      },
      {
        title: 'Access Security, Switching & L2/L3 Segmentation',
        list: [
          'Secured Cisco router administration via SSH with centralized AAA authentication on a RADIUS server and automated configuration backup/restore over TFTP (tftpd-hpa)',
          'Configured switch Port Security: MAC address filtering, per-port limits, and violation modes (Protect, Restrict, Shutdown / err-disable)',
          'VLAN segmentation (802.1Q Access/Trunk), Wireshark isolation verification, and Inter-VLAN routing via Router-on-a-Stick and Layer 3 Switch (SVI)',
          'Implemented Port Mirroring (SPAN) for traffic inspection, Port Forwarding, Standard & Extended ACLs, and Static/Dynamic NAT & PAT',
        ],
      },
      {
        title: 'Dynamic Routing, High Availability & Site-to-Site IPsec VPN',
        list: [
          'Deployed and benchmarked Static Routing, RIPv2, and OSPF with metric analysis and path verification (traceroute)',
          'Configured gateway redundancy with HSRP and VRRP, validating automatic failover upon primary router failure',
          'Interconnected two remote sites (Site A & Site B) through an encrypted Site-to-Site IPsec VPN tunnel (IKE/ISAKMP policies, interesting traffic ACLs, and Crypto Map)',
        ],
      },
    ],
    stack: ['Cisco', 'SSH', 'AAA / RADIUS', 'TFTP', 'Port Security', 'VLAN', 'Routing', 'OSPF', 'RIP', 'ACL', 'NAT/PAT', 'HSRP / VRRP', 'VPN', 'Wireshark'],
    links: [],
  },
  {
    slug: 'infrastructure-reseaux-systemes-entreprise',
    category: 'Networks & Systems',
    title: 'Enterprise Linux Network & Systems Infrastructure (Apache2, FTPS, BIND9, Postfix & Samba 4 AD)',
    short: 'Deployment and hardening of 6 core Ubuntu services: Apache2 HTTPS, vsftpd FTPS, DHCP, BIND9 DNS, Postfix/Dovecot mail, and Samba 4 Active Directory.',
    icon: 'server',
    image: '/img/projet-infra-services.svg',
    tags: ['Apache2', 'BIND9', 'Postfix / Dovecot', 'Samba 4', 'FTPS'],
    sections: [
      {
        title: 'Context & Objective',
        text: 'End-to-end deployment and hardening of a complete enterprise Linux infrastructure on Ubuntu Server covering encrypted web hosting and file transfers, IP/name management, corporate email, and a multi-OS directory controller.',
      },
      {
        title: 'HTTPS Web Server (Apache2) & Encrypted File Transfer (FTPS / vsftpd)',
        list: [
          'Deployed Apache2 VirtualHosts (mon-site.local) with an HTML/CSS/PHP login portal and HTTPS encryption (mod_ssl) using an OpenSSL RSA 2048-bit certificate',
          'Verified TLS encryption confidentiality against eavesdropping via Wireshark packet capture',
          'Configured vsftpd in passive mode with SSL/TLS (FTPS), isolated virtual users (user_configs / chroot), and validated transfers with FileZilla',
        ],
      },
      {
        title: 'DHCP, BIND9 DNS & Postfix / Dovecot Mail Server',
        list: [
          'Deployed isc-dhcp-server for dynamic IP allocation, network options, and static reservations for Windows and Linux clients',
          'Configured a primary & resolver BIND9 DNS server with forward/reverse zones (SOA, A, PTR, CNAME), external forwarders, and validation via dig, nslookup, and Wireshark',
          'Deployed a full Postfix (SMTP) & Dovecot (IMAP/POP3) Maildir email server with mailing lists (/etc/aliases) tested on Thunderbird',
        ],
      },
      {
        title: 'Samba 4 Active Directory Domain Controller (Kerberos, NTP & Winbind)',
        list: [
          'Provisioned a Samba 4 AD DC (realm ECOLE.SN), verified LDAP/Kerberos DNS SRV records, and managed users, groups, and password policies via samba-tool',
          'Configured a signed NTP server (mssntp) to keep clock synchronization across domain members',
          'Joined both a Windows 10 workstation and an Ubuntu Linux client to the Samba 4 domain (Kerberos krb5, Winbind, nsswitch.conf, and automatic PAM home directories)',
        ],
      },
    ],
    stack: ['Linux', 'Apache2', 'TLS / PKI', 'PHP', 'FTPS', 'vsftpd', 'DHCP', 'BIND9', 'DNS', 'Postfix / Dovecot', 'Samba 4', 'Active Directory', 'Windows', 'Wireshark'],
    links: [],
  },
  {
    slug: 'administration-reseau-windows-server',
    category: 'Networks & Systems',
    title: 'Enterprise Network Administration on Windows Server 2016',
    short: 'Active Directory domain (AD DS, GPO, roaming profiles), DNS/DHCP services, IIS web server, TLS-encrypted FTPS, and NPS (RADIUS) Wi-Fi security.',
    icon: 'server',
    image: '/img/projet-windows-server.svg',
    tags: ['Windows Server', 'Active Directory', 'IIS', 'AAA / RADIUS', 'GPO'],
    sections: [
      {
        title: 'Context & Objective',
        text: 'Designed and deployed a centralized Microsoft Windows Server 2016 infrastructure to manage identities, automate IP addressing, host secure web/file services, and enforce enterprise wireless authentication.',
      },
      {
        title: 'Active Directory (AD DS), Roaming Profiles & DNS/DHCP',
        list: [
          'Promoted Windows Server 2016 to Domain Controller (forest/domain ghost.sn), organized Organizational Units (OUs), created user accounts, and joined client machines',
          'Configured and tested Roaming Profiles over network shares so user environments follow them across domain workstations',
          'Configured DNS (forward and reverse lookup zones, A, PTR, CNAME records) and DHCP (DORA cycle, scopes, MAC reservations, and exclusions)',
        ],
      },
      {
        title: 'IIS Web Server, Isolated FTPS & NPS (RADIUS) Wi-Fi + GPO',
        list: [
          'Installed Internet Information Services (IIS) for internal web hosting and deployed an active/passive FTP server',
          'Hardened file transfers with SSL/TLS encryption (FTPS) and strict per-user directory isolation',
          'Deployed Microsoft Network Policy Server (NPS / RADIUS), authored Group Policy Objects (GPO), and configured an access point for secure enterprise Wi-Fi authentication',
        ],
      },
    ],
    stack: ['Windows Server', 'Active Directory', 'GPO', 'DNS', 'DHCP', 'IIS', 'FTPS', 'TLS / PKI', 'AAA / RADIUS', 'Windows'],
    links: [],
  },
  {
    slug: 'reseaux-mobiles-2g-3g-4g-5g',
    category: 'Telecoms, 5G & Radio',
    title: 'Cellular Mobile Networks Deployment (2G GSM, 3G UMTS, Private 4G LTE srsRAN & 5G SA Open5GS)',
    short: 'SIM/USIM card programming, GSM/3G deployment with Osmocom, SDR-based private 4G LTE (srsRAN / USRP), and 5G Standalone core (Open5GS & UERANSIM).',
    icon: 'antenna',
    image: '/img/projet-reseaux-mobiles-5g.svg',
    tags: ['5G', '4G', 'Open5GS', 'srsRAN', 'Osmocom'],
    sections: [
      {
        title: 'Context & Cellular Network Engineering (2G to 5G)',
        text: 'In-depth study of public and private mobile network architectures (2G GSM, 2.5G GPRS, 2.75G EDGE, 3G UMTS, 4G LTE/EPC, and 5G NSA/SA), paired with hands-on deployment of open-source mobile cores and SIM/USIM provisioning.',
      },
      {
        title: 'SIM/USIM Programming & 2G/3G Network with Osmocom',
        list: [
          'Cellular engineering: Macro/Micro/Pico/Femtocells, radio access (FDMA, TDMA, CDMA), mobility (Handover, Roaming), and subscriber identities (IMSI MCC 608 / MNC, MSISDN, IMEI, TMSI)',
          'Programmed 2G/3G/4G/5G SIM & USIM cards: IMSI, MSISDN, PIN, secret key Ki, OP/OPc, and XOR / Milenage authentication algorithms',
          'Deployed a 2G/3G network using Osmocom: OsmoHLR subscriber database management, MSC/VLR registration, voice call setup, and SMS delivery',
        ],
      },
      {
        title: 'Private 4G LTE (srsRAN + SDR USRP) & 5G Standalone (Open5GS + UERANSIM)',
        list: [
          'Deployed a full private 4G LTE network with srsRAN: Full-IP EPC core (MME, HSS user_db.csv, SGW/PGW), eNodeB, and UE isolated in a Linux network namespace (ip netns ue1)',
          'Interfaced 4G radio over ZeroMQ (ZMQ) and physical USRP SDR hardware (UHD drivers), demonstrating intra-eNB handover with GNU Radio Companion',
          'Deployed a 5G Standalone (5G SA) core on Ubuntu using Open5GS (AMF over N2/NGAP, SMF, AUSF, UPF) interconnected with the UERANSIM gNodeB and 5G UE simulator',
        ],
      },
    ],
    stack: ['5G', '4G', '3G', '2G', 'Open5GS', 'UERANSIM', 'srsRAN', 'SDR / USRP', 'Osmocom', 'SIM / USIM', 'Linux'],
    links: [],
  },
  {
    slug: 'telephonie-ip-asterisk-webrtc',
    category: 'Telecoms, 5G & Radio',
    title: 'IP Telephony Platform (ToIP), WebRTC & Voice Applications on Asterisk',
    short: 'Full Asterisk IPBX deployment: enterprise voice services (IVR, call center, conferencing), WebRTC, MySQL/PHP CRUD admin, and ARI voice apps.',
    icon: 'antenna',
    image: '/img/projet-toip-asterisk.svg',
    tags: ['Asterisk', 'WebRTC', 'SIP / RTP', 'MySQL', 'PHP'],
    sections: [
      {
        title: 'Context & Objective',
        text: 'Designed and deployed a complete IP Telephony (ToIP) architecture on Ubuntu 20.04 powered by the open-source Asterisk IPBX, integrating enterprise voice services, browser-based WebRTC, dynamic database provisioning, and custom voice applications.',
      },
      {
        title: 'Asterisk IPBX Core, Enterprise Services & WebRTC',
        list: [
          'Compiled and configured Asterisk (sip.conf, extensions.conf), sized bandwidth/codecs (G.711, G.729, Opus, VP8, H.264), and analyzed SIP, RTP, SDP, and RTCP flows in Wireshark',
          'Implemented enterprise telephony features: Voicemail, conference bridges, call center queues, Interactive Voice Response (IVR), Music on Hold, call transfer, and call parking',
          'Integrated WebRTC (ICE, STUN, TURN NAT traversal), customized ctxPhone and Cyber Mega Phone login UIs, and ran multi-party WebRTC conferences',
        ],
      },
      {
        title: 'Dynamic MySQL/PHP Admin & Voice Applications (ARI API)',
        list: [
          'Connected Asterisk to MySQL and built a PHP CRUD web portal to manage SIP/WebRTC accounts and browse call detail records (historique.php)',
          'Developed interactive voice apps via the Asterisk REST Interface (ARI): real-time account balance lookup by dialing a short code',
          'Built a public-health voice service allowing mothers to check child vaccination dates and triggering automated outbound reminder call campaigns',
        ],
      },
    ],
    stack: ['Asterisk', 'SIP / RTP', 'WebRTC', 'API ARI', 'MySQL', 'PHP', 'Linux', 'Wireshark'],
    links: [],
  },
  {
    slug: 'ingenierie-telecoms-rtl-sdr-adsb',
    category: 'Telecoms, 5G & Radio',
    title: 'Telecommunications Systems Engineering, RTL-SDR & Wi-Fi Security',
    short: 'Spectrum analysis with GQRX, local GSM carrier detection (kalibrate-rtl), real-time aircraft ADS-B radar tracking (dump1090), and Wi-Fi auditing (Aircrack-ng).',
    icon: 'antenna',
    image: '/img/projet-telecoms-sdr-adsb.svg',
    tags: ['RTL-SDR', 'GQRX', 'dump1090 (ADS-B)', 'kalibrate-rtl', 'Aircrack-ng'],
    sections: [
      {
        title: 'Context & Telecom Systems Engineering',
        text: 'Studied transmission systems (analog/digital signals, AM/FM/PM, ASK/FSK/PSK, OFDMA, single/multi-mode optical fiber, Li-Fi, and SISO/MIMO 8x8 antennas), complemented by hands-on Software-Defined Radio (SDR) spectrum exploration and wireless security auditing.',
      },
      {
        title: 'RTL-SDR Receiver & Real-Time Spectrum Analysis with GQRX',
        list: [
          'Configured a DVB-T2 dongle (RTL2832U & R820T2) on Linux: compiled Osmocom rtl-sdr drivers via CMake, blacklisted the kernel TV module (dvb_usb_rtl28xxu), and verified hardware with rtl_test',
          'Configured GQRX (GNU Radio) for live waterfall spectrum visualization across FM (87–108 MHz), VHF/UHF, aviation (118–136 MHz), and digital signals (PSK, RTTY)',
        ],
      },
      {
        title: 'GSM900 Scanning (kalibrate-rtl), ADS-B Radar (dump1090) & Wi-Fi Audit',
        list: [
          'Detected Senegalese mobile operator frequencies by compiling and running kalibrate-rtl (kal) on the GSM 900 MHz band',
          'Live air-traffic tracking: compiled and ran dump1090 (--interactive --net) to receive and decode 1090 MHz ADS-B aircraft transponders in real time',
          'IEEE 802.11 wireless security audit (WPA / WPA2 / WPA3): enabled Monitor mode, captured WPA2 handshakes after deauthentication, and tested passphrase strength using Aircrack-ng',
        ],
      },
    ],
    stack: ['RTL-SDR', 'GQRX', 'dump1090 (ADS-B)', 'kalibrate-rtl', 'Aircrack-ng', 'MIMO / RF', 'Optical Fiber', 'Wi-Fi / WPA2 / WPA3', 'Kali Linux', 'Linux'],
    links: [],
  },
  {
    slug: 'iac-automatisation-netdevops',
    category: 'DevOps, Virtualization & Web',
    title: 'Infrastructure as Code (IaC) & NetDevOps CI/CD Pipeline',
    short: 'Multi-OS Ansible automation, HAProxy load balancing, Terraform VM provisioning, and GitLab CI/CD network deployment on GNS3.',
    icon: 'infinity',
    image: '/img/projet-iac-netdevops.svg',
    tags: ['Ansible', 'Terraform', 'GitLab CI/CD', 'HAProxy', 'GNS3'],
    sections: [
      {
        title: 'Context & Objective',
        text: 'Applied Infrastructure as Code principles (idempotence, declarative design, version control) to automate heterogeneous server administration, virtual machine provisioning, web high availability, and continuous deployment of Cisco network topologies.',
      },
      {
        title: 'Ansible Automation, HAProxy Load Balancing & Terraform',
        list: [
          'Centralized administration via Ansible playbooks and structured inventories targeting Linux (SSH) and Windows (WinRM / SSH) hosts — users, groups, permissions, and services',
          'Automated deployment of a Load Balancer architecture featuring an HAProxy front-end (Jinja2 template) distributing traffic across two Apache2 backend servers',
          'Declarative VM provisioning on VirtualBox using Terraform (HCL) alongside a comparative study of IaC tools (Terraform, Ansible, Puppet, Chef)',
        ],
      },
      {
        title: 'NetDevOps CI/CD Pipeline (GitLab Runner + Ansible + GNS3)',
        list: [
          'Built a switched Cisco network topology in GNS3 with VLAN segmentation and Trunk aggregation',
          'Deployed GitLab and configured GitLab Runner to trigger Ansible network playbooks automatically via .gitlab-ci.yml',
          'Validated continuous production delivery: every Git push automatically updates and verifies Cisco device configurations',
        ],
      },
    ],
    stack: ['Ansible', 'Terraform', 'GitLab CI/CD', 'HAProxy', 'Apache2', 'GNS3', 'Cisco', 'VLAN', 'VirtualBox', 'Linux', 'Windows', 'SSH'],
    links: [],
  },
  {
    slug: 'virtualisation-conteneurisation-kvm-lxd-docker',
    category: 'DevOps, Virtualization & Web',
    title: 'Virtualization & Containerization Architecture (KVM/Libvirt, Hyper-V, LXC/LXD & Docker Compose)',
    short: 'Type 1/2 hypervisors (KVM, Hyper-V, VirtualBox, WSL 2), remote desktop protocols (RDP, xrdp, TightVNC, noVNC), and containerization (LXC/LXD on ZFS & Docker Compose stacks).',
    icon: 'server',
    image: '/img/projet-virtualisation-conteneurs.svg',
    tags: ['Docker Compose', 'KVM / Libvirt', 'LXC / LXD', 'Hyper-V', 'VirtualBox'],
    sections: [
      {
        title: 'Context & Objective',
        text: 'Hands-on implementation and comparison of hardware virtualization (Type 1 and Type 2 hypervisors), integrated subsystems, and system/application containerization, paired with remote graphical administration protocols.',
      },
      {
        title: 'Hypervisors (KVM/QEMU, Hyper-V, VirtualBox, WSL 2) & Remote Access (RDP, VNC, noVNC)',
        list: [
          'Deployed KVM / QEMU and Libvirt on Ubuntu: nested VT-x/AMD-V, NAT virtual switch (virbr0 / dnsmasq), and VM creation via Virt-Manager and CLI (virsh, ubuntu-vm.xml, qcow2 disks, br0 bridge)',
          'Configured Microsoft Hyper-V, Oracle VirtualBox (Guest Additions & shared folders), and WSL 2 (native Ubuntu 22.04 and Kali Linux on Windows)',
          'Set up remote desktop access: Windows RDP, multi-session Linux xrdp (port 3389, Vinagre client), TightVNC (XFCE4), and HTML5 browser proxy noVNC',
        ],
      },
      {
        title: 'System Containers (LXC / LXD) & App Orchestration (Docker & Docker Compose)',
        list: [
          'Initialized LXC / LXD with a ZFS storage pool (lxd init), deployed isolated Linux system containers with SSH key auth, and configured LXD UI',
          'Managed Docker on Ubuntu: custom image creation (docker commit), isolated bridge networking (mon_pont 172.18.0.0/16), and inter-container connectivity',
          'Orchestrated a multi-container WordPress + MySQL + phpMyAdmin stack via Docker Compose (docker-compose.yml)',
        ],
      },
    ],
    stack: ['Docker', 'Docker Compose', 'KVM / Libvirt', 'LXC / LXD', 'Hyper-V', 'VirtualBox', 'WSL 2', 'RDP / VNC / noVNC', 'Linux', 'Windows', 'MySQL'],
    links: [],
  },
  {
    slug: 'jumelles-store',
    category: 'DevOps, Virtualization & Web',
    title: 'Jumelles Store — Bags & Shoes E-Commerce Platform',
    short: 'Full-stack online store: catalog, persistent cart, WhatsApp order confirmation, admin back-office, and Wave / Orange Money payment support.',
    icon: 'cart',
    image: '/img/projet-jumelles-store.jpg',
    tags: ['Vue.js 3', 'Node.js', 'PostgreSQL', 'Docker'],
    sections: [
      {
        title: 'The Project',
        text: 'Designed and developed a mobile-first e-commerce platform for a Senegalese women’s bags and shoes boutique.',
      },
      {
        title: 'Features',
        list: [
          'Product catalog for bags and shoes with variants (colors, sizes)',
          'Persistent shopping cart and server-validated checkout flow',
          'Direct order confirmation via WhatsApp',
          'Wave and Orange Money payment support with an API-ready transaction model',
          'Admin back-office for managing products, photos, and orders',
        ],
      },
      {
        title: 'Architecture & Security',
        list: [
          'Vue.js 3 frontend (Composition API, Pinia, Vue Router, Tailwind CSS)',
          'TypeScript Node.js / Express REST API',
          'PostgreSQL 16 database with transactional stock locking',
          'MinIO (S3) object storage with server-side upload validation',
          'HttpOnly cookie & Keycloak (OIDC) authentication, Content Security Policy (CSP)',
          'Containerized deployment with Docker Compose and Nginx',
        ],
      },
    ],
    stack: ['Vue.js 3', 'Pinia', 'Tailwind CSS', 'Node.js', 'Express', 'TypeScript', 'PostgreSQL', 'MinIO', 'Keycloak', 'Docker', 'Nginx'],
    links: [{ label: 'Source code on GitHub', url: 'https://github.com/khadamasy/jumelles-store' }],
  },
  {
    slug: 'evens',
    category: 'DevOps, Virtualization & Web',
    title: 'EVENS — Event Discovery, Booking & Management Platform',
    short: 'Live web application for discovering, booking, and organizing events with category filtering, online ticketing, and an organizer dashboard.',
    icon: 'calendar',
    image: '/img/projet-evens.svg',
    tags: ['React', 'Node.js', 'JavaScript', 'Render'],
    sections: [
      {
        title: 'The Project',
        text: 'EVENS is a modern web platform dedicated to discovering, booking, and organizing standout events (conferences, concerts, workshops, professional meetups).',
      },
      {
        title: 'Key Features',
        list: [
          'Interactive event catalog with search and filtering by category, date, and location',
          'Detailed event pages with online booking and registration',
          'Organizer workspace to create, publish, and manage events and attendees',
          'Responsive interface built for mobile, tablet, and desktop, deployed live on Render',
        ],
      },
    ],
    stack: ['React', 'JavaScript', 'Node.js', 'HTML', 'CSS', 'Render'],
    links: [
      { label: 'Visit live site', url: 'https://evens-iqik.onrender.com/evenements' },
    ],
  },
]

export const education = [
  {
    degree: 'Bachelor’s Degree in Telecommunications & Networks',
    school: 'École Centrale des Logiciels Libres et des Télécommunications (EC2LT) · Dakar, Senegal',
    period: '2022 – 2025',
    mention: 'First-Class Honors (Très Bien)',
    speciality: 'Cybersecurity & DevOps Track',
    domains: ['Computer Networks', 'Telecommunications', 'Cybersecurity', 'DevOps', 'Systems Administration'],
  },
  {
    degree: 'Year 1 Bachelor in Physics & Chemistry',
    school: 'Université Cheikh Anta Diop de Dakar (UCAD) · Dakar, Senegal',
    period: '2021 – 2022',
    mention: '',
    speciality: 'Physical & Chemical Sciences',
    domains: ['Physics', 'Chemistry', 'Mathematics'],
  },
  {
    degree: 'Scientific Baccalaureate — Series S2',
    school: 'Lycée de Pikine / EST · Dakar, Senegal',
    period: '2019 – 2020',
    mention: '',
    speciality: 'Scientific Track (S2)',
    domains: ['Experimental Sciences', 'Physics & Chemistry', 'Mathematics'],
  },
]

export const nav = [
  { id: 'accueil', label: 'Home', icon: 'layers' },
  { id: 'a-propos', label: 'About', icon: 'user' },
  { id: 'competences', label: 'Skills', icon: 'code' },
  { id: 'experiences', label: 'Experience', icon: 'briefcase' },
  { id: 'projets', label: 'Projects', icon: 'folder' },
  { id: 'formation', label: 'Education', icon: 'graduation' },
  { id: 'contact', label: 'Contact', icon: 'mail' },
]
