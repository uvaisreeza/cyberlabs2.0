const groups = [
  {name:"Reconnaissance & OSINT",short:"Recon & OSINT",icon:"◎",lab:"dns",data:`
Nmap|Network discovery and service inventory.
Masscan|High-speed network inventory in isolated environments.
Amass|Domain and DNS asset discovery.
Subfinder|Passive subdomain inventory.
Assetfinder|Related domain asset discovery.
Shodan|Internet-connected device intelligence service.|Account / service
Censys|Internet infrastructure intelligence service.|Account / service
Maltego|Relationship visualization and intelligence analysis.|Desktop / license
theHarvester|Public organizational asset research.
Recon-ng|Modular reconnaissance research framework.
SpiderFoot|OSINT collection and correlation.
Fierce|DNS discovery and domain analysis.
DNSenum|DNS record and domain inventory.
DNSrecon|DNS configuration review.
Whois|Domain registration lookup.
Dig|DNS query and record inspection.
ExifTool|File metadata inspection.
Sherlock|Public username presence research.
Maigret|Public profile research.
FOCA|Document metadata investigation.
Netdiscover|Local network asset inventory.
RustScan|Local network port inventory.
`},
  {name:"Web Application & API Testing",short:"Web & API",icon:"◇",lab:"web",data:`
Burp Suite|Web security proxy and request inspection.|Desktop / license
OWASP ZAP|Web application security assessment and proxy.
SQLmap|SQL injection analysis in controlled test environments.
Nikto|Web server configuration assessment.
Gobuster|Web content inventory in authorized environments.
Ffuf|Web input and content testing in isolated labs.
Dirb|Web content inventory.
Dirsearch|Web path inventory.
Feroxbuster|Recursive web content inventory.
Wfuzz|Web input testing in controlled environments.
Nuclei|Template-based security assessment.
WPScan|WordPress security assessment.|Account / service
JoomScan|Joomla security assessment.
Droopescan|CMS configuration review.
Commix|Command injection research in controlled labs.
XSStrike|Cross-site scripting research.
Dalfox|Cross-site scripting analysis.
Arjun|HTTP parameter discovery.
ParamSpider|Historical web parameter research.
WhatWeb|Web technology fingerprinting.
Wappalyzer|Web technology identification.|Account / service
Caido|Web security testing workstation.|Desktop / license
`},
  {name:"Vulnerability Scanners",short:"Vulnerability",icon:"◈",lab:"headers",data:`
Nessus|Infrastructure vulnerability assessment.|Desktop / license
OpenVAS|Network vulnerability assessment.
Qualys|Cloud-based security and compliance assessment.|Account / service
Nexpose|Infrastructure vulnerability management.|Desktop / license
Lynis|Unix-like system security auditing.
Trivy|Container and dependency vulnerability assessment.
Grype|Software package vulnerability assessment.
`},
  {name:"Exploitation & Post-Exploitation",short:"Security research",icon:"⌘",lab:"logs",data:`
Metasploit Framework|Exploit research and validation in isolated training labs.
SearchSploit|Reference search for publicly documented vulnerabilities.
CrackMapExec|Windows and directory security research in isolated labs.
NetExec|Enterprise network security research.
Impacket|Python network protocol research toolkit.
BloodHound|Identity relationship and privilege-path analysis.
SharpHound|Directory relationship data collection.
Responder|Network authentication security research.
Mimikatz|Windows credential-security research.
LaZagne|Credential storage security research.
PowerView|Windows directory security research.
Empire|Adversary-emulation research in isolated labs.
Covenant|Adversary-emulation research framework.
Sliver|Adversary-emulation research framework.
Havoc|Adversary-emulation research framework.
Evil-WinRM|Windows remote administration research.
Chisel|Network tunneling research.
Ligolo-ng|Network routing and tunneling research.
Proxychains|Proxy routing configuration tool.
Netcat|Network socket utility.
Socat|Bidirectional data stream utility.
LinPEAS|Linux privilege and configuration review.
WinPEAS|Windows privilege and configuration review.
`},
  {name:"Password Cracking & Brute Force",short:"Password security",icon:"✳",lab:"hash",data:`
Hashcat|Password-hash research and authorized auditing.
John the Ripper|Password-hash security research.
Hydra|Authentication resilience research.
Medusa|Authentication resilience research.
Ncrack|Network authentication assessment.
CeWL|Wordlist research in controlled environments.
Crunch|Password policy and wordlist research.
Ophcrack|Windows password-hash education.
RainbowCrack|Precomputed hash research.
Kerbrute|Kerberos authentication security research.
`},
  {name:"Wireless & Bluetooth Auditing",short:"Wireless & Bluetooth",icon:"◉",lab:"network",data:`
Aircrack-ng|Wireless security research.
Kismet|Wireless network observation and inventory.
Wifite|Wireless security assessment in isolated labs.
Reaver|WPS security research.
Bully|WPS protocol research.
Bettercap|Network and wireless security research.
Ettercap|Network traffic security research.
Fluxion|Wireless impersonation awareness research.
Airgeddon|Wireless security research workflow.
hcxdumptool|Wireless capture research.
BlueHydra|Bluetooth device inventory research.
`},
  {name:"Network Sniffing & Spoofing",short:"Network analysis",icon:"∿",lab:"network",data:`
Wireshark|Packet capture inspection and protocol analysis.
Tcpdump|Network capture inspection.
Tshark|Command-line packet analysis.
NetworkMiner|Network forensic analysis.
Yersinia|Layer-two protocol security research.
Scapy|Packet analysis and protocol research.
Macchanger|Network interface address research.
Mitmproxy|HTTP traffic inspection and proxy debugging.
`},
  {name:"Reverse Engineering & Forensics",short:"Forensics & reversing",icon:"▣",lab:"forensics",data:`
Ghidra|Binary analysis and reverse engineering.
IDA Pro|Interactive binary disassembly.|Desktop / license
Radare2|Binary analysis toolkit.
Cutter|Graphical reverse engineering interface.
Binary Ninja|Interactive binary analysis.|Desktop / license
OllyDbg|Windows binary debugging.
x64dbg|Windows binary debugging.
GDB|Program debugging and memory inspection.
Autopsy|Digital forensic evidence analysis.
Volatility|Memory forensic analysis.
Binwalk|Firmware and embedded file analysis.
Strings|Printable string extraction.
Apktool|Android package resource inspection.
JADX|Android code inspection.
Frida|Application instrumentation research.
MobSF|Mobile application security assessment.
`}
];
const tools = groups.flatMap((g, i) => g.data.trim().split("\n").map(line=>{const [name,description,requirement="External install"] = line.split("|");return {name,description,requirement,group:i,lab: name==="SQLmap"?"sql": ["XSStrike","Dalfox"].includes(name)?"xss":name==="ExifTool"?"forensics":g.lab}}));
