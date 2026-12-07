<template>
  <svg
    class="tech-icon"
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    focusable="false"
  >
    <!-- Cisco (official bridge bars) -->
    <g v-if="key === 'cisco'" fill="#00BCEB">
      <rect x="1.5" y="10" width="2" height="5" rx="1" />
      <rect x="4.8" y="7" width="2" height="10" rx="1" />
      <rect x="8.1" y="4.5" width="2" height="12.5" rx="1" />
      <rect x="11.4" y="8.5" width="2" height="7" rx="1" />
      <rect x="14.7" y="4.5" width="2" height="12.5" rx="1" />
      <rect x="18" y="7" width="2" height="10" rx="1" />
      <rect x="21" y="10" width="2" height="5" rx="1" />
    </g>

    <!-- Routage / Routing (router circular arrows) -->
    <g v-else-if="key === 'routage' || key === 'routing'" stroke="#38BDF8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="9.5" fill="rgba(56,189,248,0.12)" />
      <path d="M8 9h7l-2.2-2.2M16 15H9l2.2 2.2" />
      <path d="M12 7v10" stroke-opacity="0.45" />
    </g>

    <!-- Switching (network switch with ports) -->
    <g v-else-if="key === 'switching'" stroke="#60A5FA" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
      <rect x="2" y="7" width="20" height="10" rx="2.5" fill="rgba(96,165,250,0.12)" />
      <rect x="5" y="10.2" width="2.4" height="3.6" rx="0.5" fill="#60A5FA" stroke="none" />
      <rect x="8.8" y="10.2" width="2.4" height="3.6" rx="0.5" fill="#60A5FA" stroke="none" />
      <rect x="12.6" y="10.2" width="2.4" height="3.6" rx="0.5" fill="#60A5FA" stroke="none" />
      <circle cx="18.2" cy="11" r="1" fill="#34D399" stroke="none" />
      <circle cx="18.2" cy="13.5" r="1" fill="#38BDF8" stroke="none" />
    </g>

    <!-- VLAN (segmented network nodes) -->
    <g v-else-if="key === 'vlan'" stroke="#818CF8" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
      <rect x="9" y="2.5" width="6" height="4.5" rx="1" fill="rgba(129,140,248,0.2)" />
      <rect x="2.5" y="16.5" width="6" height="4.5" rx="1" fill="rgba(52,211,153,0.2)" stroke="#34D399" />
      <rect x="15.5" y="16.5" width="6" height="4.5" rx="1" fill="rgba(251,191,36,0.2)" stroke="#FBBF24" />
      <path d="M12 7v4.5M5.5 16.5V13a1.5 1.5 0 0 1 1.5-1.5h10a1.5 1.5 0 0 1 1.5 1.5v3.5" />
    </g>

    <!-- RIP (hop-by-hop routing) -->
    <g v-else-if="key === 'rip'" stroke="#34D399" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="4.5" cy="17.5" r="2.3" fill="#34D399" />
      <circle cx="12" cy="6.5" r="2.3" fill="#34D399" />
      <circle cx="19.5" cy="17.5" r="2.3" fill="#34D399" />
      <path d="M6.2 15.5 10.4 8.6M13.6 8.6l4.2 6.9M7 17.5h10" stroke-dasharray="2 2" />
    </g>

    <!-- OSPF (shortest path graph) -->
    <g v-else-if="key === 'ospf'" stroke="#F59E0B" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
      <polygon points="12,3 20.5,8.5 17.5,19.5 6.5,19.5 3.5,8.5" fill="rgba(245,158,11,0.12)" />
      <path d="M12 3v16.5M3.5 8.5l17 0M6.5 19.5 20.5 8.5" stroke-opacity="0.7" />
      <circle cx="12" cy="3" r="2" fill="#F59E0B" stroke="none" />
      <circle cx="20.5" cy="8.5" r="2" fill="#F59E0B" stroke="none" />
      <circle cx="6.5" cy="19.5" r="2" fill="#F59E0B" stroke="none" />
    </g>

    <!-- Windows / Windows Server (official Microsoft Windows 4-pane logo) -->
    <g v-else-if="key === 'windows' || key === 'windows server'" fill="#00ADEF">
      <rect x="2.5" y="2.5" width="8.8" height="8.8" rx="1.2" />
      <rect x="12.7" y="2.5" width="8.8" height="8.8" rx="1.2" />
      <rect x="2.5" y="12.7" width="8.8" height="8.8" rx="1.2" />
      <rect x="12.7" y="12.7" width="8.8" height="8.8" rx="1.2" />
    </g>

    <!-- NAT/PAT / TCP/IP / LAN/WAN -->
    <g v-else-if="['nat/pat', 'tcp/ip', 'lan/wan'].includes(key)" stroke="#38BDF8" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="9.2" fill="rgba(56,189,248,0.14)" />
      <ellipse cx="12" cy="12" rx="4.2" ry="9.2" />
      <path d="M3 12h18M4.5 7.5h15M4.5 16.5h15" />
    </g>

    <!-- DNS / BIND9 / DHCP / FTP / FTPS / vsftpd / TFTP / Postfix / Dovecot -->
    <g v-else-if="['dns', 'bind9', 'dhcp', 'ftp', 'ftps', 'vsftpd', 'tftp', 'postfix / dovecot', 'postfix', 'dovecot'].includes(key)" stroke="#60A5FA" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
      <rect x="3" y="4" width="18" height="7" rx="1.8" fill="rgba(96,165,250,0.16)" />
      <rect x="3" y="13" width="18" height="7" rx="1.8" fill="rgba(52,211,153,0.16)" stroke="#34D399" />
      <circle cx="6.8" cy="7.5" r="1" fill="#60A5FA" stroke="none" />
      <circle cx="6.8" cy="16.5" r="1" fill="#34D399" stroke="none" />
      <path d="M10.5 7.5h7M10.5 16.5h7" />
    </g>

    <!-- Samba / Samba 4 / LDAP -->
    <g v-else-if="['samba', 'samba 4', 'ldap'].includes(key)" stroke="#F59E0B" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
      <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z" fill="rgba(245,158,11,0.16)" />
      <circle cx="12" cy="13" r="2.2" fill="#F59E0B" stroke="none" />
      <path d="M8.5 13h7" />
    </g>

    <!-- GitLab / GitLab CI/CD -->
    <g v-else-if="key === 'gitlab' || key === 'gitlab ci/cd'">
      <polygon points="12,21 3,13 6,4 9.5,11 14.5,11 18,4 21,13" fill="#FC6D26" />
      <polygon points="12,21 9.5,11 14.5,11" fill="#E24329" />
    </g>

    <!-- HAProxy / GNS3 -->
    <g v-else-if="key === 'haproxy' || key === 'gns3'" stroke="#38BDF8" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="6" cy="12" r="2.5" fill="#38BDF8" stroke="none" />
      <circle cx="18" cy="7" r="2.3" fill="#10B981" stroke="none" />
      <circle cx="18" cy="17" r="2.3" fill="#10B981" stroke="none" />
      <path d="M8.3 11.2 15.8 7.8M8.3 12.8l7.5 3.4" />
    </g>

    <!-- GPON / Asterisk / Téléphonie IP / IP Telephony / ToIP / VoIP / SIP / RTP / WebRTC / ARI -->
    <g v-else-if="['gpon', 'asterisk', 'telephonie ip', 'ip telephony', 'toip', 'voip', 'sip / rtp', 'webrtc', 'api ari'].includes(key)" stroke="#F97316" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="9.5" fill="rgba(249,115,22,0.15)" />
      <path d="M12 6.5v11M7.2 9.2l9.6 5.6M16.8 9.2l-9.6 5.6" />
    </g>

    <!-- PHP (official purple oval) -->
    <g v-else-if="key === 'php'">
      <ellipse cx="12" cy="12" rx="10" ry="6.2" fill="#777BB4" />
      <path d="M6.2 14.5 7 9.5h2.5c1.1 0 1.7.6 1.5 1.6-.2 1.1-.9 1.6-2 1.6H7.8l-.3 1.8H6.2Zm4.8 0 .8-5h1.3l-.3 1.8h1.2c1 0 1.4.5 1.2 1.5l-.3 1.7h-1.3l.3-1.6c.1-.4 0-.6-.4-.6h-.9l-.4 2.2H11Zm5.2 0 .8-5h2.4c1.1 0 1.7.6 1.5 1.6-.2 1.1-.9 1.6-2 1.6h-1.1l-.3 1.8h-1.3Z" fill="#FFFFFF" />
    </g>

    <!-- Laravel (official red 3D wireframe cube) -->
    <g v-else-if="key === 'laravel'" stroke="#FF2D20" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none">
      <path d="m3.5 7 4.2-2.4L12 7v5.2l4.3-2.5 4.2 2.4v5L12 22l-8.5-4.9V7Z" fill="rgba(255,45,32,0.14)" />
      <path d="M3.5 7 7.7 9.5 12 7M7.7 9.5v5.2L12 17.2l8.5-5.1M12 12.2v5M16.3 9.7l4.2 2.4" />
    </g>

    <!-- MySQL / MariaDB -->
    <g v-else-if="key === 'mysql' || key === 'mariadb'" stroke="#00758F" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <ellipse cx="12" cy="5.5" rx="7.5" ry="3" fill="rgba(0,117,143,0.3)" stroke="#F29111" />
      <path d="M4.5 5.5v6c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-6" fill="rgba(0,117,143,0.45)" />
      <path d="M4.5 11.5v6c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-6" fill="rgba(242,145,17,0.28)" stroke="#F29111" />
    </g>

    <!-- Ryu / Open vSwitch / OpenFlow -->
    <g v-else-if="['ryu', 'open vswitch', 'openflow'].includes(key)" stroke="#10B981" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
      <rect x="3" y="5" width="18" height="14" rx="3" fill="rgba(16,185,129,0.15)" />
      <path d="m7 9 3 3-3 3M17 9l-3 3 3 3M11 15h2" />
    </g>

    <!-- Flask -->
    <g v-else-if="key === 'flask'" stroke="#E2E8F0" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
      <path d="M9 3h6M10 3v5.2L5.2 17a2.5 2.5 0 0 0 2.2 3.7h9.2A2.5 2.5 0 0 0 18.8 17L14 8.2V3" fill="rgba(226,232,240,0.12)" />
      <path d="M7.2 14.5h9.6" stroke="#38BDF8" />
    </g>

    <!-- Kali Linux (blue dragon-style emblem) -->
    <g v-else-if="key === 'kali linux'" stroke="#367BF0" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none">
      <path d="M4 17c2.5-1.5 5-2 7.5-1.2 1.8.6 3.5 1.8 5.5 1.5 1.6-.2 2.8-1.4 3-2.8.2-1.7-1.1-3.1-2.8-3.3-1.4-.2-2.6.5-3.4 1.3" />
      <path d="M5 12.5c2.2-2.5 5.4-4 9-3.8 2 .1 3.7.9 5 2.1" />
      <path d="M8.5 7.5c2.2-1.8 5.2-2.5 8-1.5" />
    </g>

    <!-- Metasploit (official blue M shield) -->
    <g v-else-if="key === 'metasploit'">
      <path d="M12 2.5 19.5 5.5v6.2c0 4.8-3.3 8.6-7.5 9.8-4.2-1.2-7.5-5-7.5-9.8V5.5L12 2.5Z" fill="#2596CD" />
      <path d="M8 15.8V8.5l4 4 4-4v7.3" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none" />
    </g>

    <!-- Wazuh (official cyan W.) -->
    <g v-else-if="key === 'wazuh'">
      <path d="M3.2 7.5 6.4 16.5 9.6 9.5 12.8 16.5 16 7.5" stroke="#00A9E0" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" fill="none" />
      <circle cx="19.5" cy="15.6" r="1.8" fill="#00A9E0" />
    </g>

    <!-- pfSense (pf badge) -->
    <g v-else-if="key === 'pfsense'">
      <rect x="2.5" y="4" width="19" height="16" rx="3" fill="#212121" stroke="#38BDF8" stroke-width="1.3" />
      <path d="M6.2 16V9.2h2.3a2 2 0 0 1 0 4H6.2M13.2 16v-5.3c0-1 .7-1.7 1.8-1.7h1.4M12 12h3.8" stroke="#FFFFFF" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" fill="none" />
    </g>

    <!-- Scapy / Hping3 / Turbo Intruder / Aircrack-ng / Pentesting -->
    <g v-else-if="['scapy', 'hping3', 'turbo intruder', 'aircrack-ng', 'pentesting'].includes(key)" stroke="#F97316" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
      <polygon points="13,2 4,14 11,14 10,22 20,10 13,10" fill="rgba(249,115,22,0.2)" />
    </g>

    <!-- Wireshark -->
    <g v-else-if="key === 'wireshark'">
      <circle cx="12" cy="12" r="9.5" fill="rgba(22,121,167,0.25)" stroke="#38BDF8" stroke-width="1.8" />
      <path d="M3.5 15.5h4.2c.8-4.5 3.6-8 7.5-8.5-1.4 2.5-1.5 5.5-.6 8.5h5.9" stroke="#38BDF8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
    </g>

    <!-- Zabbix (official red Z square) -->
    <g v-else-if="key === 'zabbix'">
      <rect x="2.5" y="2.5" width="19" height="19" rx="3.2" fill="#D40000" />
      <path d="M7.5 7.5h9l-9 9h9" stroke="#FFFFFF" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" fill="none" />
    </g>

    <!-- TLS / PKI / LUKS / USBGuard -->
    <g v-else-if="['tls / pki', 'tls', 'luks / cryptsetup', 'usbguard'].includes(key)">
      <rect x="5" y="10.5" width="14" height="10" rx="2.2" fill="rgba(16,185,129,0.2)" stroke="#10B981" stroke-width="1.9" />
      <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" stroke="#10B981" stroke-width="1.9" stroke-linecap="round" />
      <circle cx="12" cy="15.5" r="1.5" fill="#10B981" />
    </g>

    <!-- Proxmox (official orange/dark X logo) -->
    <g v-else-if="key === 'proxmox'" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M5 5l5 7-5 7M19 5l-5 7 5 7" stroke="#E57000" />
      <circle cx="12" cy="5.5" r="1.6" fill="#38BDF8" />
      <circle cx="12" cy="18.5" r="1.6" fill="#38BDF8" />
    </g>

    <!-- VMware / VirtualBox / Virtualisation / KVM / Hyper-V / LXC / LXD / WSL 2 / RDP / noVNC -->
    <g v-else-if="['vmware', 'virtualbox', 'virtualisation', 'kvm / libvirt', 'hyper-v', 'lxc / lxd', 'wsl 2', 'rdp / vnc / novnc'].includes(key)" stroke="#0091DA" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <rect x="3" y="3" width="11" height="11" rx="2.2" fill="rgba(0,145,218,0.18)" />
      <rect x="10" y="10" width="11" height="11" rx="2.2" fill="rgba(56,189,248,0.18)" stroke="#38BDF8" />
    </g>

    <!-- Automatisation / Automation / DevOps -->
    <g v-else-if="['automatisation', 'automation', 'devops'].includes(key)" stroke="#38BDF8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M18.18 8A5.1 5.1 0 0 0 14.5 9.6L9.5 14.4A5.1 5.1 0 0 1 5.82 16a4 4 0 0 1 0-8 5.1 5.1 0 0 1 3.68 1.6l5 4.8A5.1 5.1 0 0 0 18.18 16a4 4 0 0 0 0-8Z" fill="rgba(56,189,248,0.14)" />
    </g>

    <!-- SIEM / Suricata / VirusTotal / IDS/IPS / Forensique / Forensics / Volatility / FTK Imager / Autopsy / Lynis / Nessus / Trivy -->
    <g v-else-if="['siem', 'suricata', 'virustotal', 'ids/ips', 'securite des infrastructures', 'tests de securite', 'forensique', 'forensics', 'volatility', 'ftk imager', 'autopsy', 'ntfs / mft', 'lynis', 'nessus', 'trivy'].includes(key)" stroke="#38BDF8" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 2.5 19 5.5v6c0 5-3.3 9-7 10.2-3.7-1.2-7-5.2-7-10.2v-6L12 2.5Z" fill="rgba(56,189,248,0.16)" />
      <circle cx="12" cy="11.5" r="2.6" stroke="#FACC15" />
      <path d="m14 13.5 2 2" stroke="#FACC15" />
    </g>

    <!-- Prometheus / Grafana (Monitoring & Observability) -->
    <g v-else-if="key === 'prometheus' || key === 'grafana'" stroke="#F97316" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="9.2" fill="rgba(249,115,22,0.16)" />
      <path d="M12 6.5c1.8 2 2.8 3.6 2.8 5.4a2.8 2.8 0 0 1-5.6 0c0-1.8 1-3.4 2.8-5.4Z" fill="#F59E0B" stroke="none" />
      <path d="M7.5 17.5h9" stroke="#FDBA74" />
    </g>

    <!-- Slack (ChatOps & Alerting) -->
    <g v-else-if="key === 'slack'" stroke-width="2.2" stroke-linecap="round">
      <path d="M8.5 5v6M5 8.5h6" stroke="#36C5F0" />
      <path d="M15.5 5v6M13 8.5h6" stroke="#2EB67D" />
      <path d="M15.5 13v6M13 15.5h6" stroke="#ECB22E" />
      <path d="M8.5 13v6M5 15.5h6" stroke="#E01E5A" />
    </g>

    <!-- RADIUS / AAA / Port Security / ACL -->
    <g v-else-if="['radius', 'aaa / radius', 'port security', 'acl'].includes(key)" stroke="#10B981" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 2.5 19 5.5v6c0 5-3.3 9-7 10.2-3.7-1.2-7-5.2-7-10.2v-6L12 2.5Z" fill="rgba(16,185,129,0.16)" />
      <circle cx="12" cy="10.5" r="2" fill="#10B981" stroke="none" />
      <path d="M12 12.5v3.5" />
    </g>

    <!-- HSRP / VRRP (High Availability gateways) -->
    <g v-else-if="['hsrp / vrrp', 'hsrp', 'vrrp'].includes(key)" stroke="#38BDF8" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
      <rect x="2.5" y="5" width="7.5" height="6" rx="1.5" fill="rgba(56,189,248,0.18)" />
      <rect x="14" y="5" width="7.5" height="6" rx="1.5" fill="rgba(16,185,129,0.18)" stroke="#10B981" />
      <circle cx="12" cy="18" r="2.5" fill="#F59E0B" stroke="none" />
      <path d="M6.2 11l4.5 5M17.8 11l-4.5 5" />
    </g>

    <!-- Apache2 -->
    <g v-else-if="key === 'apache2' || key === 'apache'" stroke="#D22128" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M18.5 3.5c-5 2-9.5 6.5-12 13.5l-2 3.5M14.5 7.5l3.5.5M11.5 11.5l4 .5M8.5 15.5l4 .5" />
    </g>

    <!-- Ubuntu (official orange Circle of Friends) -->
    <g v-else-if="key === 'ubuntu'">
      <circle cx="12" cy="12" r="9.8" fill="#E95420" />
      <circle cx="12" cy="12" r="4.3" fill="none" stroke="#FFFFFF" stroke-width="1.7" />
      <circle cx="17.3" cy="12" r="1.45" fill="#FFFFFF" />
      <circle cx="9.35" cy="7.4" r="1.45" fill="#FFFFFF" />
      <circle cx="9.35" cy="16.6" r="1.45" fill="#FFFFFF" />
    </g>

    <!-- System Maintenance / Dual-boot / Hardware / Installation -->
    <g v-else-if="['installation windows & linux', 'windows & linux installation', 'configuration dual-boot', 'dual-boot setup', 'reparation systeme windows', 'windows system repair', 'remplacement de composants pc', 'pc hardware replacement'].includes(key)" stroke="#38BDF8" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" fill="none">
      <rect x="3" y="4" width="18" height="12.5" rx="2" fill="rgba(56,189,248,0.14)" />
      <path d="M8 20h8M12 16.5V20" />
      <path d="m9.5 10.2 1.7 1.7 3.5-3.5" stroke="#34D399" />
    </g>

    <!-- Linux (Tux penguin) -->
    <g v-else-if="key === 'linux'">
      <path d="M12 2.2c-3.1 0-4.6 2.4-4.6 5.5 0 1.4.4 2.5.4 3.4 0 1.2-2.1 2.9-2.1 5.6 0 2.5 1.8 4.5 6.3 4.5s6.3-2 6.3-4.5c0-2.7-2.1-4.4-2.1-5.6 0-.9.4-2 .4-3.4 0-3.1-1.5-5.5-4.6-5.5Z" fill="#263238" stroke="#90A4AE" stroke-width="0.9" />
      <ellipse cx="12" cy="15.2" rx="3.6" ry="4.3" fill="#ECEFF1" />
      <circle cx="10.5" cy="6.8" r="1.1" fill="#FFF" />
      <circle cx="13.5" cy="6.8" r="1.1" fill="#FFF" />
      <circle cx="10.7" cy="6.9" r="0.55" fill="#000" />
      <circle cx="13.3" cy="6.9" r="0.55" fill="#000" />
      <path d="M10.1 8.8c1.1-.5 2.7-.5 3.8 0L12 10.6 10.1 8.8Z" fill="#FFB300" />
      <ellipse cx="9" cy="20.4" rx="2.3" ry="1.3" fill="#FFB300" />
      <ellipse cx="15" cy="20.4" rx="2.3" ry="1.3" fill="#FFB300" />
    </g>

    <!-- Active Directory / GPO / IIS (Microsoft Azure AD pyramid / directory) -->
    <g v-else-if="['active directory', 'ad ds', 'gpo', 'iis'].includes(key)">
      <polygon points="12,2.2 21.5,14.5 12,21.8 2.5,14.5" fill="rgba(0,120,212,0.22)" stroke="#0078D4" stroke-width="1.6" />
      <path d="M12 2.2v19.6M2.5 14.5 12 11l9.5 3.5" stroke="#50E6FF" stroke-width="1.6" />
      <circle cx="12" cy="11" r="2.1" fill="#50E6FF" />
    </g>

    <!-- SSH (Terminal prompt + security key) -->
    <g v-else-if="key === 'ssh'">
      <rect x="2" y="3.5" width="20" height="17" rx="3" fill="#1E293B" stroke="#4EAA25" stroke-width="1.8" />
      <path d="m6.5 9 3.2 3-3.2 3M11.5 15h5" stroke="#4EAA25" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
    </g>

    <!-- Pare-feu / Firewall (Firewall shield + flame/bricks) -->
    <g v-else-if="key === 'pare-feu' || key === 'firewall'">
      <path d="M12 2.5 19.5 5.5v6c0 5-3.4 9.1-7.5 10.3-4.1-1.2-7.5-5.3-7.5-10.3v-6L12 2.5Z" fill="rgba(249,115,22,0.18)" stroke="#F97316" stroke-width="1.8" />
      <path d="M12.3 7.5c.4 1.8 2.7 2.6 2.7 5.2a3 3 0 0 1-6 0c0-1.6 1-2.6 1.6-3.5.3.9.9 1.3.9 1.3s.4-1.6.8-3Z" fill="#EF4444" />
    </g>

    <!-- VPN (Encrypted shield + lock tunnel) -->
    <g v-else-if="key === 'vpn'">
      <circle cx="12" cy="12" r="9.5" fill="rgba(16,185,129,0.14)" stroke="#10B981" stroke-width="1.8" />
      <rect x="8.5" y="11" width="7" height="5.8" rx="1.4" fill="#10B981" />
      <path d="M10 11V9.2a2 2 0 0 1 4 0V11" stroke="#10B981" stroke-width="1.8" stroke-linecap="round" />
    </g>

    <!-- Analyse réseau / Network Analysis (Wireshark fin + pulse) -->
    <g v-else-if="key === 'analyse reseau' || key === 'network analysis'">
      <circle cx="12" cy="12" r="9.5" fill="rgba(22,121,167,0.2)" stroke="#38BDF8" stroke-width="1.8" />
      <path d="M3.5 15.5h4.2c.8-4.5 3.6-8 7.5-8.5-1.4 2.5-1.5 5.5-.6 8.5h5.9" stroke="#38BDF8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
    </g>

    <!-- Supervision / Monitoring (Monitoring pulse radar) -->
    <g v-else-if="key === 'supervision' || key === 'monitoring'" stroke="#A855F7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <rect x="2.5" y="4" width="19" height="16" rx="2.5" fill="rgba(168,85,247,0.14)" />
      <path d="M5.5 12h3l2-4.2 3 8.4 2-4.2h3" stroke="#C084FC" />
    </g>

    <!-- Audit de sécurité / Security Audit (Shield + check magnifier) -->
    <g v-else-if="key === 'audit de securite' || key === 'security audit'" stroke="#EAB308" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 2.5 19 5.5v6c0 5-3.3 9-7 10.2-3.7-1.2-7-5.2-7-10.2v-6L12 2.5Z" fill="rgba(234,179,8,0.14)" />
      <path d="m9 12 2 2 4-4" stroke="#FACC15" stroke-width="2.2" />
    </g>

    <!-- Docker / Docker Compose (official Docker whale & containers) -->
    <g v-else-if="key === 'docker' || key === 'docker compose'" fill="#2496ED">
      <rect x="5" y="8.5" width="2.4" height="2.2" rx="0.3" />
      <rect x="7.8" y="8.5" width="2.4" height="2.2" rx="0.3" />
      <rect x="10.6" y="8.5" width="2.4" height="2.2" rx="0.3" />
      <rect x="13.4" y="8.5" width="2.4" height="2.2" rx="0.3" />
      <rect x="7.8" y="5.9" width="2.4" height="2.2" rx="0.3" />
      <rect x="10.6" y="5.9" width="2.4" height="2.2" rx="0.3" />
      <rect x="10.6" y="3.3" width="2.4" height="2.2" rx="0.3" />
      <path d="M21.8 11.2c-.6-.4-1.9-.5-2.8-.3-.2-1.2-.9-2.2-2-2.8l-.4-.2-.2.4c-.5.9-.6 2.2-.1 3.1-.4.2-1.2.5-2.2.5H2.4c-.3 1.6-.1 3.7 1 5.2 1.3 1.7 3.3 2.5 5.9 2.5 5.4 0 9.4-2.5 11.3-7 .8.1 1.6 0 2-.8.1-.2.1-.4-.8-.6Z" />
    </g>

    <!-- Git (official orange Git diamond) -->
    <g v-else-if="key === 'git'">
      <path d="M21.6 11.1 12.9 2.4a1.3 1.3 0 0 0-1.8 0L9.3 4.2l2.3 2.3a1.6 1.6 0 0 1 2 2l2.2 2.2a1.6 1.6 0 1 1-1 1l-2-2v5.3a1.6 1.6 0 1 1-1.3-.1V9.4a1.6 1.6 0 0 1-.9-2.1L8.3 5 2.4 11a1.3 1.3 0 0 0 0 1.8l8.7 8.7a1.3 1.3 0 0 0 1.8 0l8.7-8.7a1.3 1.3 0 0 0 0-1.8Z" fill="#F05032" />
    </g>

    <!-- GitHub (official Octocat) -->
    <g v-else-if="key === 'github'" fill="#FFFFFF">
      <path d="M12 1.2a10.8 10.8 0 0 0-3.42 21.05c.54.1.74-.23.74-.52v-1.85c-3 .65-3.63-1.45-3.63-1.45-.49-1.25-1.2-1.58-1.2-1.58-.98-.67.07-.66.07-.66 1.09.08 1.66 1.12 1.66 1.12.97 1.65 2.54 1.17 3.16.9.1-.7.38-1.17.69-1.44-2.4-.27-4.92-1.2-4.92-5.34 0-1.18.42-2.14 1.11-2.9-.11-.27-.48-1.37.1-2.86 0 0 .91-.29 2.98 1.1a10.3 10.3 0 0 1 5.42 0c2.07-1.39 2.97-1.1 2.97-1.1.59 1.49.22 2.59.11 2.86.69.76 1.11 1.72 1.11 2.9 0 4.15-2.53 5.06-4.94 5.33.39.34.73 1 .73 2.02v2.99c0 .29.2.63.75.52A10.8 10.8 0 0 0 12 1.2Z" />
    </g>

    <!-- Jenkins (official Jenkins emblem) -->
    <g v-else-if="key === 'jenkins'">
      <circle cx="12" cy="12" r="9.8" fill="#D33833" />
      <circle cx="12" cy="12" r="7.6" fill="#F0D6B7" />
      <path d="M8.5 9.5c.8-1.5 2.2-2.2 3.5-2.2s2.7.7 3.5 2.2c-.3 3.2-1.5 5.2-3.5 5.2s-3.2-2-3.5-5.2Z" fill="#335061" />
      <path d="m10 15.5 2 1.3 2-1.3-.6 2.5-1.4-.7-1.4.7-.6-2.5Z" fill="#D33833" />
    </g>

    <!-- Ansible (official Ansible circle + A) -->
    <g v-else-if="key === 'ansible'">
      <circle cx="12" cy="12" r="10" fill="#EE0000" />
      <path d="M12.4 6.2 17.2 17.4a.6.6 0 0 1-.87.76L11.2 14.3l-1.5 2.9a.5.5 0 0 1-.9-.4L11.5 6.2a.5.5 0 0 1 .9 0Zm-.4 2.7-1.5 3.7 3.2 2.4-1.7-6.1Z" fill="#FFFFFF" />
    </g>

    <!-- Terraform (official HashiCorp Terraform blocks) -->
    <g v-else-if="key === 'terraform'" fill="#844FBA">
      <polygon points="2.5,3 8.3,6.3 8.3,13 2.5,9.7" />
      <polygon points="9.2,6.8 15,10.1 15,16.8 9.2,13.5" />
      <polygon points="15.9,10.1 21.5,6.8 21.5,13.5 15.9,16.8" />
      <polygon points="9.2,14.5 15,17.8 15,22 9.2,18.7" />
    </g>

    <!-- Fibre optique / Optical Fiber (optical fiber cables glowing) -->
    <g v-else-if="key === 'fibre optique' || key === 'optical fiber'" stroke="#00E5FF" stroke-width="2" stroke-linecap="round">
      <path d="M3 18C7 18 9 7 19 7" />
      <path d="M3 14c4 0 7-4 14-4" stroke="#38BDF8" />
      <path d="M3 21c6 0 9-7 17-7" stroke="#818CF8" />
      <circle cx="19.5" cy="7" r="2" fill="#00E5FF" stroke="none" />
      <circle cx="17.5" cy="10" r="1.7" fill="#38BDF8" stroke="none" />
      <circle cx="20.2" cy="14" r="1.7" fill="#818CF8" stroke="none" />
    </g>

    <!-- FTTH (Fiber to the Home) -->
    <g v-else-if="key === 'ftth'" stroke="#22C55E" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
      <path d="m3 11 9-7.5L21 11" />
      <path d="M5.5 9.5V19a1.5 1.5 0 0 0 1.5 1.5h10a1.5 1.5 0 0 0 1.5-1.5V9.5" fill="rgba(34,197,94,0.14)" />
      <path d="M9 15.5h6M12 12.5v6" stroke="#4ADE80" />
    </g>

    <!-- 2G / 3G / 4G / 5G / Osmocom / srsRAN / Open5GS / UERANSIM / SDR / SIM / RTL-SDR / GQRX / dump1090 / kalibrate-rtl / MIMO -->
    <g v-else-if="['2g', '3g', '4g', '5g', 'osmocom', 'srsran', 'open5gs', 'ueransim', 'sdr / usrp', 'sim / usim', 'rtl-sdr', 'gqrx', 'dump1090 (ads-b)', 'kalibrate-rtl', 'mimo / rf', 'wi-fi / wpa2 / wpa3'].includes(key)" fill="#38BDF8">
      <rect x="3" y="15" width="3" height="5" rx="1" fill="#38BDF8" />
      <rect x="8" y="12" width="3" height="8" rx="1" :fill="key === '2g' ? 'rgba(56,189,248,0.3)' : '#38BDF8'" />
      <rect x="13" y="8.5" width="3" height="11.5" rx="1" :fill="['2g','3g'].includes(key) ? 'rgba(56,189,248,0.3)' : '#06B6D4'" />
      <rect x="18" y="4.5" width="3" height="15.5" rx="1" :fill="['5g','open5gs','ueransim'].includes(key) ? '#EC4899' : 'rgba(56,189,248,0.3)'" />
    </g>

    <!-- HTML5 (official orange shield) -->
    <g v-else-if="key === 'html'">
      <polygon points="3.5,2 20.5,2 19,19.2 12,21.5 5,19.2" fill="#E34F26" />
      <polygon points="12,3.5 18.8,3.5 17.5,18 12,19.7" fill="#EF652A" />
      <path d="M7.2 6.5h9.6l-.3 2.3H9.7l.2 2.4h6.3l-.6 5.6-3.6 1-3.6-1-.2-2.8h2.2l.1 1.4 1.5.4 1.5-.4.2-2H7.6l-.4-6.9Z" fill="#FFFFFF" />
    </g>

    <!-- CSS3 (official blue shield) -->
    <g v-else-if="key === 'css'">
      <polygon points="3.5,2 20.5,2 19,19.2 12,21.5 5,19.2" fill="#1572B6" />
      <polygon points="12,3.5 18.8,3.5 17.5,18 12,19.7" fill="#33A9DC" />
      <path d="M7.2 6.5h9.6l-.5 6.9-.3 3.4-4 1.1-4-1.1-.2-2.7h2.3l.1 1.3 1.8.5 1.8-.5.2-2.2H7.7l-.2-2.2h6.7l.2-2.2H7.4l-.2-2.3Z" fill="#FFFFFF" />
    </g>

    <!-- JavaScript (official yellow JS square) -->
    <g v-else-if="key === 'javascript'">
      <rect x="2.2" y="2.2" width="19.6" height="19.6" rx="2.8" fill="#F7DF1E" />
      <path d="M10.8 17c0 1.8-1 2.7-2.6 2.7-1.4 0-2.2-.7-2.6-1.6l1.5-.9c.3.5.6.9 1.1.9.6 0 .9-.3.9-1.1V11h1.7v6Zm5.9 2.7c-1.7 0-2.8-.8-3.3-1.9l1.5-.9c.4.7.9 1.2 1.8 1.2.8 0 1.3-.4 1.3-.9 0-.6-.5-.9-1.4-1.3l-.5-.2c-1.4-.6-2.3-1.3-2.3-2.8 0-1.4 1.1-2.5 2.7-2.5 1.2 0 2.1.4 2.7 1.5l-1.4.9c-.3-.6-.7-.8-1.3-.8-.6 0-1 .4-1 .8 0 .6.4.8 1.2 1.2l.5.2c1.6.7 2.5 1.4 2.5 2.9 0 1.7-1.3 2.6-3 2.6Z" fill="#000000" />
    </g>

    <!-- Python (official blue & yellow snakes) -->
    <g v-else-if="key === 'python'">
      <path d="M11.9 2.2c-4.3 0-4 1.9-4 1.9v2h4.1v.6H6.2S2.3 6.3 2.3 11.8s3.4 5.3 3.4 5.3h2v-2.6s-.1-3.4 3.3-3.4h4.5s3.2.1 3.2-3.1V4.8s.5-2.6-6.8-2.6Zm-2.3 1.5a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6Z" fill="#3776AB" />
      <path d="M12.1 21.8c4.3 0 4-1.9 4-1.9v-2H12v-.6h5.8s3.9.4 3.9-5.1-3.4-5.3-3.4-5.3h-2v2.6s.1 3.4-3.3 3.4H8.5s-3.2-.1-3.2 3.1v3.2s-.5 2.6 6.8 2.6Zm2.3-1.5a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6Z" fill="#FFD43B" />
    </g>

    <!-- Vue.js 3 (official Vue logo) -->
    <g v-else-if="key === 'vue.js 3' || key === 'vue.js'">
      <polygon points="12,19.8 2.2,4 6.2,4 12,13.5 17.8,4 21.8,4" fill="#41B883" />
      <polygon points="12,13.6 6.2,4 9.8,4 12,7.7 14.2,4 17.8,4" fill="#35495E" />
    </g>

    <!-- React (official cyan atom) -->
    <g v-else-if="key === 'react' || key === 'react.js'" stroke="#61DAFB" stroke-width="1.5" fill="none">
      <circle cx="12" cy="12" r="2.1" fill="#61DAFB" stroke="none" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
    </g>

    <!-- Render (cloud hosting) -->
    <g v-else-if="key === 'render'" fill="#46E3B7">
      <path d="M16.5 3.5a5 5 0 0 0-4.9 4.1A4.5 4.5 0 0 0 7.5 12c0 2.5 2 4.5 4.5 4.5h.5V20H5V9.5A6 6 0 0 1 11 3.5h5.5Z" />
    </g>

    <!-- Pinia (official Pinia pineapple) -->
    <g v-else-if="key === 'pinia'">
      <path d="M12 2c.9 1.6 1 3.5.3 4.8.9-1.1 2.4-1.8 3.8-1.6-.8 1.4-1.7 2.4-3 2.8H11c-1.3-.4-2.2-1.4-3-2.8 1.4-.2 2.9.5 3.8 1.6C11 5.5 11.1 3.6 12 2Z" fill="#52CE63" />
      <ellipse cx="12" cy="14.5" rx="5.2" ry="6.5" fill="#FFD859" />
      <circle cx="10.2" cy="13.5" r="0.8" fill="#1E293B" />
      <circle cx="13.8" cy="13.5" r="0.8" fill="#1E293B" />
      <path d="M10.8 16c.7.6 1.7.6 2.4 0" stroke="#1E293B" stroke-width="1.2" stroke-linecap="round" />
    </g>

    <!-- Tailwind CSS (official double wave) -->
    <g v-else-if="key === 'tailwind css'" fill="#06B6D4">
      <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35.98 1 2.12 2.15 4.6 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35C15.62 7.15 14.48 6 12 6ZM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35.98 1 2.12 2.15 4.6 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35C10.62 13.15 9.48 12 7 12Z" />
    </g>

    <!-- Node.js (official green hexagon) -->
    <g v-else-if="key === 'node.js'">
      <polygon points="12,2 20.6,7 20.6,17 12,22 3.4,17 3.4,7" fill="#5FA04E" />
      <path d="M10.5 8.5v7l5-3.5-5-3.5Z" fill="#FFFFFF" />
    </g>

    <!-- Express -->
    <g v-else-if="key === 'express'">
      <rect x="2" y="4" width="20" height="16" rx="3" fill="#1E293B" stroke="#94A3B8" stroke-width="1.5" />
      <path d="M5.5 14.5h4.2M5.5 12h3.5M5.5 9.5h4.2M5.5 9.5v5M13.5 9.5l5 5M18.5 9.5l-5 5" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" />
    </g>

    <!-- TypeScript (official blue TS square) -->
    <g v-else-if="key === 'typescript'">
      <rect x="2.2" y="2.2" width="19.6" height="19.6" rx="2.8" fill="#3178C6" />
      <path d="M6.2 11.2h6.2v1.6h-2.2v6.6H8.4v-6.6H6.2v-1.6Zm10.2 8.3c-1.5 0-2.6-.6-3.1-1.6l1.4-.9c.3.6.9 1 1.7 1 .7 0 1.2-.3 1.2-.8 0-.5-.4-.8-1.3-1.1l-.5-.2c-1.3-.5-2.1-1.2-2.1-2.5 0-1.3 1-2.3 2.6-2.3 1.2 0 2.1.4 2.6 1.4l-1.3.9c-.3-.5-.7-.8-1.3-.8-.6 0-.9.3-.9.7 0 .5.4.7 1.2 1l.5.2c1.5.6 2.3 1.3 2.3 2.6 0 1.5-1.2 2.4-2.8 2.4Z" fill="#FFFFFF" />
    </g>

    <!-- PostgreSQL (database cylinders in official blue) -->
    <g v-else-if="key === 'postgresql'">
      <ellipse cx="12" cy="5.5" rx="7.5" ry="3" fill="#336791" stroke="#60A5FA" stroke-width="1.5" />
      <path d="M4.5 5.5v6c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-6" fill="rgba(51,103,145,0.65)" stroke="#60A5FA" stroke-width="1.5" />
      <path d="M4.5 11.5v6c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-6" fill="rgba(51,103,145,0.85)" stroke="#60A5FA" stroke-width="1.5" />
    </g>

    <!-- MinIO (official crimson S3 object storage badge) -->
    <g v-else-if="key === 'minio'">
      <rect x="2.5" y="2.5" width="19" height="19" rx="4" fill="#C72E49" />
      <path d="M6.5 16.5v-9l5.5 5.5 5.5-5.5v9" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
    </g>

    <!-- Keycloak (official cyan/blue identity shield) -->
    <g v-else-if="key === 'keycloak'">
      <polygon points="12,2 20.5,6.8 20.5,17.2 12,22 3.5,17.2 3.5,6.8" fill="#008AAA" />
      <circle cx="10.5" cy="12" r="2.6" stroke="#FFFFFF" stroke-width="2" />
      <path d="M13.1 12H18v2.2M15.8 12v1.8" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" />
    </g>

    <!-- Nginx (official green hexagon N) -->
    <g v-else-if="key === 'nginx'">
      <polygon points="12,2 20.6,7 20.6,17 12,22 3.4,17 3.4,7" fill="#009639" />
      <path d="M8.5 16V8l7 8V8" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
    </g>

    <!-- SDN (Software Defined Network) -->
    <g v-else-if="key === 'sdn'" stroke="#38BDF8" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="6" r="3" fill="rgba(56,189,248,0.25)" />
      <circle cx="5.5" cy="18" r="2.5" fill="rgba(56,189,248,0.25)" />
      <circle cx="12" cy="18" r="2.5" fill="rgba(56,189,248,0.25)" />
      <circle cx="18.5" cy="18" r="2.5" fill="rgba(56,189,248,0.25)" />
      <path d="M10.5 8.5 6.2 15.6M12 9v6.5M13.5 8.5l4.3 7.1" />
    </g>

    <!-- Cybersécurité / Cybersecurity -->
    <g v-else-if="key === 'cybersecurite' || key === 'cybersecurity'" stroke="#38BDF8" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 2.5 19 5.5v6c0 5-3.3 9-7 10.2-3.7-1.2-7-5.2-7-10.2v-6L12 2.5Z" fill="rgba(56,189,248,0.18)" />
      <path d="m9 12 2 2 4-4" stroke="#34D399" stroke-width="2.2" />
    </g>

    <!-- Réseaux / Réseaux informatiques / Networking / Computer Networks -->
    <g v-else-if="['reseaux', 'reseaux informatiques', 'networking', 'computer networks'].includes(key)" stroke="#60A5FA" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
      <rect x="9" y="2.5" width="6" height="4.5" rx="1" fill="rgba(96,165,250,0.22)" />
      <rect x="2.5" y="16.5" width="6" height="4.5" rx="1" fill="rgba(96,165,250,0.22)" />
      <rect x="15.5" y="16.5" width="6" height="4.5" rx="1" fill="rgba(96,165,250,0.22)" />
      <path d="M12 7v4.5M5.5 16.5V13a1.5 1.5 0 0 1 1.5-1.5h10a1.5 1.5 0 0 1 1.5 1.5v3.5" />
    </g>

    <!-- Télécommunications -->
    <g v-else-if="key === 'telecommunications'" stroke="#38BDF8" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="10" r="2" fill="#38BDF8" />
      <path d="M8.5 6.5a5 5 0 0 1 7 0M5.5 3.5a9.2 9.2 0 0 1 13 0M12 12v8M8.5 20h7" />
    </g>

    <!-- Administration systèmes / Systems Administration -->
    <g v-else-if="key === 'administration systemes' || key === 'systems administration'" stroke="#A855F7" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
      <rect x="3" y="4" width="18" height="6" rx="1.5" fill="rgba(168,85,247,0.18)" />
      <rect x="3" y="14" width="18" height="6" rx="1.5" fill="rgba(168,85,247,0.18)" />
      <circle cx="6.5" cy="7" r="1" fill="#34D399" stroke="none" />
      <circle cx="6.5" cy="17" r="1" fill="#34D399" stroke="none" />
      <path d="M11 7h6M11 17h6" />
    </g>

    <!-- Microsoft Word (official blue W badge) -->
    <g v-else-if="key === 'word'">
      <rect x="6" y="3" width="15" height="18" rx="2.2" fill="#2B579A" />
      <path d="M10 8h8M10 12h8M10 16h8" stroke="rgba(255,255,255,0.45)" stroke-width="1.6" stroke-linecap="round" />
      <rect x="2.5" y="6.5" width="11" height="11" rx="2" fill="#185ABD" stroke="#FFFFFF" stroke-width="0.8" />
      <path d="M4.8 9.2 6.2 15l1.8-4.2L9.8 15l1.4-5.8" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
    </g>

    <!-- Microsoft Excel (official green X badge) -->
    <g v-else-if="key === 'excel'">
      <rect x="6" y="3" width="15" height="18" rx="2.2" fill="#107C41" />
      <path d="M10 8h8M10 12h8M10 16h8" stroke="rgba(255,255,255,0.45)" stroke-width="1.6" stroke-linecap="round" />
      <rect x="2.5" y="6.5" width="11" height="11" rx="2" fill="#185C37" stroke="#FFFFFF" stroke-width="0.8" />
      <path d="m5.5 9.3 5 5.4M10.5 9.3l-5 5.4" stroke="#FFFFFF" stroke-width="1.7" stroke-linecap="round" />
    </g>

    <!-- Microsoft PowerPoint (official orange-red P badge) -->
    <g v-else-if="key === 'powerpoint' || key === 'power point'">
      <circle cx="13.5" cy="12" r="8" fill="#D24726" />
      <path d="M13.5 4a8 8 0 0 1 8 8h-8V4Z" fill="#FF8F6B" />
      <rect x="2.5" y="6.5" width="11" height="11" rx="2" fill="#C43E1C" stroke="#FFFFFF" stroke-width="0.8" />
      <path d="M6.2 15V9.2h2.5a1.8 1.8 0 0 1 0 3.6H6.2" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
    </g>

    <!-- Microsoft Project (MS Project official green Gantt badge) -->
    <g v-else-if="['ms project', 'microsoft project', 'microsoft project (ms project)'].includes(key)">
      <rect x="6" y="3" width="15" height="18" rx="2.2" fill="#217346" />
      <rect x="11" y="7" width="6" height="2.4" rx="1" fill="#86EFAC" />
      <rect x="13" y="11" width="6" height="2.4" rx="1" fill="#4ADE80" />
      <rect x="10" y="15" width="7" height="2.4" rx="1" fill="#BBF7D0" />
      <rect x="2.5" y="6.5" width="11" height="11" rx="2" fill="#185C37" stroke="#FFFFFF" stroke-width="0.8" />
      <path d="M6.2 15V9.2h2.5a1.8 1.8 0 0 1 0 3.6H6.2" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
    </g>

    <!-- Trello (official blue Kanban board logo) -->
    <g v-else-if="key === 'trello'">
      <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="#0079BF" />
      <rect x="5.5" y="5.5" width="5.2" height="12" rx="1.3" fill="#FFFFFF" />
      <rect x="13.3" y="5.5" width="5.2" height="7.5" rx="1.3" fill="#FFFFFF" />
    </g>

    <!-- UML / Merise / Draw.io (Modeling & Architecture diagrams) -->
    <g v-else-if="['uml', 'merise', 'draw.io'].includes(key)" stroke="#F59E0B" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <rect x="8.5" y="2.5" width="7" height="4.8" rx="1.2" fill="rgba(245,158,11,0.22)" />
      <rect x="2.5" y="16.2" width="7" height="5" rx="1.2" fill="rgba(56,189,248,0.22)" stroke="#38BDF8" />
      <rect x="14.5" y="16.2" width="7" height="5" rx="1.2" fill="rgba(16,185,129,0.22)" stroke="#10B981" />
      <path d="M12 7.3v4.5M6 16.2v-4.4h12v4.4" />
    </g>

    <!-- Cisco Packet Tracer -->
    <g v-else-if="key === 'cisco packet tracer'" stroke="#00BCEB" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="9.2" fill="rgba(0,188,235,0.15)" />
      <rect x="8.5" y="8.5" width="7" height="7" rx="1.5" fill="#00BCEB" stroke="none" />
      <path d="M12 2.8v3.5M12 17.7v3.5M2.8 12h3.5M17.7 12h3.5" />
    </g>

    <!-- Default fallback badge -->
    <g v-else stroke="#38BDF8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="8" fill="rgba(56,189,248,0.15)" />
      <circle cx="12" cy="12" r="2.5" fill="#38BDF8" stroke="none" />
    </g>
  </svg>
</template>

<script>
export default {
  name: 'TechIcon',
  props: {
    name: { type: String, required: true },
    size: { type: [Number, String], default: 17 },
  },
  computed: {
    key() {
      return this.name
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .trim()
    },
  },
}
</script>
