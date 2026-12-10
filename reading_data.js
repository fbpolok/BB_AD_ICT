window.BB_ICT_READING_DATA = {
  "metadata": {
    "title": "Topic-Wise Reading Material — Bangladesh Bank AD (ICT)",
    "active_subject_id": 4,
    "active_subject_en": "Computer Networks & Cyber Security",
    "active_subject_bn": "কম্পিউটার নেটওয়ার্ক ও সাইবার নিরাপত্তা",
    "chapters_count": 6,
    "estimated_total_minutes": 45
  },
  "roadmap": [
    { "subject_id": 4, "title": "Computer Networks & Cyber Security", "bn": "কম্পিউটার নেটওয়ার্ক ও সাইবার নিরাপত্তা", "status": "available", "chapters": 6 },
    { "subject_id": 1, "title": "Programming & OOP", "bn": "প্রোগ্রামিং ও OOP", "status": "coming_soon" },
    { "subject_id": 2, "title": "Data Structures & Algorithms", "bn": "ডেটা স্ট্রাকচার ও অ্যালগরিদম", "status": "coming_soon" },
    { "subject_id": 3, "title": "Database Management Systems", "bn": "ডেটাবেইস ও SQL", "status": "coming_soon" },
    { "subject_id": 5, "title": "Operating Systems & Linux", "bn": "অপারেটিং সিস্টেম ও লিনাক্স", "status": "coming_soon" },
    { "subject_id": 6, "title": "Digital Logic & Architecture", "bn": "ডিজিটাল লজিক ও আর্কিটেকচার", "status": "coming_soon" },
    { "subject_id": 8, "title": "Banking ICT & BB Guidelines", "bn": "ব্যাংকিং আইসিটি ও বাংলাদেশ ব্যাংক", "status": "coming_soon" }
  ],
  "chapters": [
    {
      "id": "net_osi_tcpip",
      "number": 1,
      "subject_id": 4,
      "read_minutes": 7,
      "priority": "High Importance",
      "title_en": "OSI & TCP/IP Models, Encapsulation & Network Devices",
      "title_bn": "OSI ও TCP/IP মডেল, এনক্যাপসুলেশন, টপোলজি ও নেটওয়ার্ক ডিভাইস",
      "summary": "Understand how data travels from your browser down to the wire and back up — the foundation behind every networking question in Bangladesh Bank AD (ICT).",
      "intuition": {
        "title": "Simple Real-World Analogy",
        "text": "Think of the OSI model like sending a confidential letter from Bangladesh Bank HQ to a branch. You write the message (Application), put it in a formatted envelope (Presentation), schedule delivery (Session), break big reports into numbered parcels (Transport), write the branch street address (Network), put the local courier's next-hop tag on it (Data Link), and hand it to the delivery van on the road (Physical). At each layer going down, a new wrapper/header is added (Encapsulation); at the destination going up, each layer unwraps its own header (Decapsulation)."
      },
      "sections": [
        {
          "heading": "1. The 7 OSI Layers vs 4 TCP/IP Layers (Must-Memorize Table)",
          "intro": "Memory Trick (Bottom Layer 1 → Top Layer 7): \"Please Do Not Throw Sausage Pizza Away\" (Physical, Data Link, Network, Transport, Session, Presentation, Application).",
          "table": {
            "headers": ["Layer", "OSI Layer", "TCP/IP Layer", "Data Unit (PDU)", "Core Job & Key Protocols", "Devices"],
            "rows": [
              ["7", "Application", "Application", "Data / Message", "User network services: HTTP/HTTPS, DNS, SMTP, FTP, DHCP, SSH", "Gateway, WAF, Proxy"],
              ["6", "Presentation", "Application", "Data", "Translation, Encryption/Decryption (TLS/SSL), Compression (JPEG, ASCII)", "Gateway"],
              ["5", "Session", "Application", "Data", "Session setup, checkpoints, dialog control (NetBIOS, RPC, PPTP)", "Gateway"],
              ["4", "Transport", "Transport", "Segment (TCP) / Datagram (UDP)", "End-to-end (process-to-process) delivery, port numbers, flow & error control: TCP, UDP", "L4 Load Balancer, Stateful Firewall"],
              ["3", "Network", "Internet", "Packet", "Logical addressing (IP) & best-path routing across networks: IPv4, IPv6, ICMP, OSPF, BGP, IPSec", "Router, Layer-3 Switch"],
              ["2", "Data Link", "Network Access", "Frame", "Node-to-node delivery on local link, MAC addressing, framing, error detection (CRC): Ethernet, Wi-Fi (802.11), PPP, ARP*", "Switch, Bridge, NIC"],
              ["1", "Physical", "Network Access", "Bits (0s & 1s)", "Raw electrical/optical/radio signaling, voltage, cables, bit rate", "Hub, Repeater, Modem, Cables"]
            ]
          }
        },
        {
          "heading": "2. Encapsulation Flow (Sender → Receiver)",
          "code": "Sender (Encapsulation - adds headers going DOWN):\n[Application Data]\n  → + TCP/UDP Header (Port #)        = SEGMENT\n    → + IP Header (Src/Dst IP)       = PACKET\n      → + MAC Header + FCS Trailer   = FRAME   (ONLY Data Link adds a Trailer!)\n        → 101100101...               = BITS on wire\n\nReceiver (Decapsulation - strips headers going UP):\nBITS → FRAME → PACKET → SEGMENT → Application Data"
        },
        {
          "heading": "3. Network Devices: Collision Domain vs Broadcast Domain",
          "intro": "This is one of the most repeated MCQ concepts in DU CSE and BUET technical exams:",
          "table": {
            "headers": ["Device", "OSI Layer", "Collision Domain", "Broadcast Domain", "Key Behavior"],
            "rows": [
              ["Hub / Repeater", "Layer 1 (Physical)", "Single shared (does NOT break)", "Single shared", "Repeats bits to ALL ports (half-duplex, causes collisions)"],
              ["Bridge / Switch", "Layer 2 (Data Link)", "Breaks! (1 per port)", "Single shared (unless VLANs used)", "Forwards frames smartly using MAC address table"],
              ["Router", "Layer 3 (Network)", "Breaks! (1 per interface)", "Breaks! (1 per interface)", "Routes packets between different IP subnets; stops L2 broadcasts"],
              ["Gateway", "All Layers (up to L7)", "Breaks", "Breaks", "Translates between completely different protocols/architectures"]
            ]
          }
        },
        {
          "heading": "4. Topologies, Media Access & Error Detection",
          "bullets": [
            "Mesh Topology Links: For `n` devices, a full mesh needs `n(n − 1) / 2` cables and each device needs `n − 1` ports. (Example: 6 nodes → `6 × 5 / 2 = 15` links).",
            "CSMA/CD (Ethernet — IEEE 802.3): Sense carrier → transmit → if collision occurs, send jam signal and wait using Binary Exponential Backoff.",
            "CSMA/CA (Wi-Fi — IEEE 802.11): Wireless cannot detect collisions while transmitting, so it avoids them using IFS, Contention Window, and optional RTS/CTS.",
            "Error Detection vs Correction (Hamming Distance `d_min`): To detect up to `s` bit errors, need `d_min ≥ s + 1`. To correct up to `t` bit errors, need `d_min ≥ 2t + 1`.",
            "CRC (Cyclic Redundancy Check): Uses binary polynomial division (XOR, no carries). If remainder at receiver is `0`, frame is accepted; non-zero means error detected."
          ]
        }
      ],
      "exam_traps": [
        "Data Link Layer (Layer 2) is the ONLY OSI layer that adds BOTH a header and a trailer (FCS/CRC).",
        "A Switch breaks Collision Domains (each port is its own collision domain), but does NOT break Broadcast Domains unless VLANs are configured. Only a Router breaks Broadcast Domains.",
        "ARP works between Layer 2 and Layer 3 (resolves an IP address to a MAC address) and uses Layer-2 broadcast (`FF:FF:FF:FF:FF:FF`)."
      ],
      "quick_recap": [
        "PDUs: Layer 4 = Segment, Layer 3 = Packet, Layer 2 = Frame, Layer 1 = Bits.",
        "Layer 2 = Hop-to-hop (MAC changes at every router); Layer 3 = End-to-end host (IP stays same across routers, except NAT); Layer 4 = Process-to-process (Ports).",
        "Full mesh cables = `n(n-1)/2`; Hamming detect `s` errors = `s+1`, correct `t` errors = `2t+1`."
      ]
    },
    {
      "id": "net_ip_subnetting",
      "number": 2,
      "subject_id": 4,
      "read_minutes": 10,
      "priority": "Tier 1 — Must-Master",
      "title_en": "IPv4/IPv6 Addressing, CIDR, VLSM & Subnetting Made Easy",
      "title_bn": "IPv4/IPv6 অ্যাড্রেসিং, CIDR, VLSM ও সাবনেটিং ক্যালকুলেশন",
      "summary": "Master subnetting once and score guaranteed full marks in both Preliminary MCQs and Written VLSM design problems.",
      "intuition": {
        "title": "The 10-Second Mental Model",
        "text": "An IPv4 address has 32 bits split into two parts: [Network Portion | Host Portion]. The CIDR prefix `/n` simply tells you how many bits belong to the Network! The remaining `h = 32 − n` bits belong to Hosts. Total addresses in the block = `2^h`, and Usable Host IPs = `2^h − 2` (subtract 1 for the first IP = Network ID, and 1 for the last IP = Broadcast Address)."
      },
      "sections": [
        {
          "heading": "1. IPv4 Classes & RFC 1918 Private IP Ranges",
          "table": {
            "headers": ["Class", "First Octet Range", "Default Mask / Prefix", "RFC 1918 Private Range (Non-routable on Internet)", "Purpose"],
            "rows": [
              ["Class A", "1 – 126 (0xxxxxxx)", "255.0.0.0 (/8)", "10.0.0.0 – 10.255.255.255 (10.0.0.0/8)", "Very large networks"],
              ["Class B", "128 – 191 (10xxxxxx)", "255.255.0.0 (/16)", "172.16.0.0 – 172.31.255.255 (172.16.0.0/12)", "Medium–large networks"],
              ["Class C", "192 – 223 (110xxxxx)", "255.255.255.0 (/24)", "192.168.0.0 – 192.168.255.255 (192.168.0.0/16)", "Small LANs / branches"],
              ["Class D", "224 – 239 (1110xxxx)", "N/A", "N/A", "Multicast (e.g., OSPF 224.0.0.5)"],
              ["Class E", "240 – 255 (1111xxxx)", "N/A", "N/A", "Experimental / Reserved"]
            ]
          }
        },
        {
          "heading": "2. Special Addresses You Must Know",
          "bullets": [
            "Loopback (`127.0.0.0/8`, commonly `127.0.0.1`): Tests your own device's TCP/IP stack (that's why Class A stops at 126, not 127!).",
            "APIPA / Link-Local (`169.254.0.0/16`): Automatically self-assigned by Windows/OS when no DHCP server responds.",
            "Default Route (`0.0.0.0/0`): Matches any destination not explicitly listed in the routing table.",
            "Limited Broadcast (`255.255.255.255`): Reaches all hosts on the current local subnet (never forwarded by routers)."
          ]
        },
        {
          "heading": "3. Instant CIDR Lookup Table (Memorize /24 to /30!)",
          "table": {
            "headers": ["CIDR", "Subnet Mask", "Host Bits (h)", "Total IPs (2^h)", "Usable Hosts (2^h − 2)", "Common Use"],
            "rows": [
              ["/20", "255.255.240.0", "12", "4,096", "4,094", "Large campus / ISP block (3rd octet step = 16)"],
              ["/22", "255.255.252.0", "10", "1,024", "1,022", "Medium org / supernet of four /24s (step = 4)"],
              ["/24", "255.255.255.0", "8", "256", "254", "Standard office LAN"],
              ["/25", "255.255.255.128", "7", "128", "126", "Half of a /24 (2 subnets)"],
              ["/26", "255.255.255.192", "6", "64", "62", "Quarter of a /24 (4 subnets)"],
              ["/27", "255.255.255.224", "5", "32", "30", "Small branch (8 subnets)"],
              ["/28", "255.255.255.240", "4", "16", "14", "Small server/DMZ segment"],
              ["/29", "255.255.255.248", "3", "8", "6", "Tiny router/firewall segment"],
              ["/30", "255.255.255.252", "2", "4", "2", "Point-to-point WAN link between 2 routers"]
            ]
          }
        },
        {
          "heading": "4. The Magic Block-Size Shortcut (Worked Examples)",
          "intro": "Rule: Find the 'interesting octet' (the octet that is NOT 255 and NOT 0). Then `Block Size = 256 − Mask Octet`. Subnets start at multiples of Block Size: `0, B, 2B, 3B, ...`",
          "code": "EXAMPLE 1: Find Network ID, Broadcast & Usable Range for 192.168.10.75/26\n  Step 1: /26 → Subnet Mask = 255.255.255.192 (4th octet is 192)\n  Step 2: Block Size = 256 - 192 = 64\n  Step 3: Multiples of 64:  0, 64, 128, 192\n  Step 4: 75 falls in the block [64 .. 127]\n  → Network ID   = 192.168.10.64\n  → Broadcast IP = 192.168.10.127  (next block 128 minus 1)\n  → Usable Range = 192.168.10.65 to 192.168.10.126  (62 hosts)\n\nEXAMPLE 2: VLSM Design for a Bank from 192.168.10.0/24\n  Always allocate LARGEST department first!\n  1) HQ (100 hosts)   → needs 2^7-2 = 126 → /25 → 192.168.10.0   – 192.168.10.127\n  2) Branch A (50)    → needs 2^6-2 = 62  → /26 → 192.168.10.128 – 192.168.10.191\n  3) Branch B (25)    → needs 2^5-2 = 30  → /27 → 192.168.10.192 – 192.168.10.223\n  4) WAN Link (2)     → needs 2^2-2 = 2   → /30 → 192.168.10.224 – 192.168.10.227"
        },
        {
          "heading": "5. NAT / PAT & IPv6 Essentials",
          "bullets": [
            "NAT (Network Address Translation): Maps private internal IPs (`10.x` / `192.168.x`) to public IP(s) at the edge router. PAT (Port Address Translation / NAT Overload) lets thousands of private devices share ONE public IP using different source port numbers.",
            "IPv6 Size & Notation: 128 bits written as 8 groups of 4 hex digits separated by colons (e.g., `2001:0db8:0000:0000:0000:0000:0000:0001`).",
            "IPv6 Compression Rules: (1) Drop leading zeros in each group (`0db8` → `db8`). (2) Replace ONE contiguous run of all-zero groups with `::` (never use `::` twice!). Example becomes `2001:db8::1`.",
            "Key IPv6 Upgrades: Fixed 40-byte header (faster routing), NO broadcast address (uses Multicast `ff00::/8` & Anycast), built-in SLAAC autoconfiguration, loopback is `::1`, and routers do NOT fragment IPv6 packets (sender handles Path MTU Discovery)."
          ]
        }
      ],
      "exam_traps": [
        "Always check whether the question asks for TOTAL addresses (`2^h`) or USABLE host addresses (`2^h − 2`). For `/20`, total = `4,096` but usable = `4,094`!",
        "In VLSM, NEVER allocate smallest-first — ALWAYS sort subnets from LARGEST host requirement to SMALLEST to avoid alignment/overlap errors.",
        "IPv4 Class B private range is `172.16.0.0` to `172.31.255.255` (`/12`), NOT `172.0.0.0/8`! So `172.32.0.1` is a PUBLIC IP."
      ],
      "quick_recap": [
        "Host bits `h = 32 − prefix`; Usable hosts = `2^h − 2`; Block Size = `256 − interesting mask octet`.",
        "Private IPs: `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`. Loopback: `127.0.0.1` (IPv4), `::1` (IPv6).",
        "Point-to-point router WAN link uses `/30` (2 usable hosts, mask `255.255.255.252`)."
      ]
    },
    {
      "id": "net_transport_app",
      "number": 3,
      "subject_id": 4,
      "read_minutes": 8,
      "priority": "Tier 1 — Must-Master",
      "title_en": "Transport & Application Protocols (TCP/UDP, HTTP, DNS, DHCP & Ports)",
      "title_bn": "ট্রান্সপোর্ট ও অ্যাপ্লিকেশন প্রোটোকল (TCP/UDP, HTTP, DNS, SMTP ও পোর্ট নম্বর)",
      "summary": "Learn how TCP guarantees reliable banking transactions, how UDP stays fast, and memorize every exam-favorite port number and protocol.",
      "intuition": {
        "title": "TCP vs UDP in One Line",
        "text": "TCP is like a registered courier with tracking and signed delivery receipts — slightly slower, but guaranteed in-order and lossless (ideal for web banking, APIs, email, file transfer). UDP is like shouting across a room or live TV broadcast — zero handshake, minimal 8-byte overhead, ultra-fast, and okay if a tiny packet drops (ideal for DNS lookups, VoIP, video streaming, DHCP)."
      },
      "sections": [
        {
          "heading": "1. TCP vs UDP Side-by-Side Comparison",
          "table": {
            "headers": ["Feature", "TCP (Transmission Control Protocol)", "UDP (User Datagram Protocol)"],
            "rows": [
              ["Connection", "Connection-oriented (3-way handshake)", "Connectionless (no handshake)"],
              ["Reliability", "Reliable (Sequence #, ACKs, Retransmission)", "Best-effort / Unreliable (no ACKs)"],
              ["Ordering", "Guaranteed in-order byte stream", "No ordering guaranteed"],
              ["Header Size", "20 bytes (minimum, up to 60 bytes)", "8 bytes (fixed: Src Port, Dst Port, Length, Checksum)"],
              ["Flow & Congestion Control", "Yes (Sliding Window, Slow Start, AIMD)", "No"],
              ["Typical Uses", "HTTP/HTTPS, SSH, FTP, SMTP, BGP, Core Banking APIs", "DNS queries, DHCP, SNMP, VoIP, Streaming, HTTP/3 (QUIC)"]
            ]
          }
        },
        {
          "heading": "2. TCP 3-Way Handshake & Congestion Control",
          "code": "TCP 3-Way Handshake (Connection Setup):\n  Client  ──── SYN (seq = x) ────────────────▶  Server\n  Client  ◀─── SYN-ACK (seq = y, ack = x+1) ──  Server\n  Client  ──── ACK (seq = x+1, ack = y+1) ───▶  Server  [ESTABLISHED]\n\nTCP 4-Way Teardown (Graceful Close):\n  Client ── FIN ──▶ Server ── ACK ──▶ Client\n  Server ── FIN ──▶ Client ── ACK ──▶ Server  (Client waits in TIME_WAIT)"
        },
        {
          "heading": "3. Flow Control vs Congestion Control (Don't Mix Them Up!)",
          "bullets": [
            "Flow Control (Receiver Protection): Uses the Receiver's Advertised Window (`rwnd`) via Sliding Window so a fast sender does not overflow a slow receiver's buffer.",
            "Congestion Control (Network Protection): Uses Congestion Window (`cwnd`) so senders do not overwhelm intermediate routers. Effective send window = `min(rwnd, cwnd)`.",
            "Slow Start: `cwnd` starts at 1 MSS and DOUBLES every RTT (exponential growth) until reaching `ssthresh`.",
            "Congestion Avoidance (AIMD): After `ssthresh`, `cwnd` increases by +1 MSS per RTT (Additive Increase). On timeout: `ssthresh = cwnd / 2`, `cwnd = 1 MSS`. On 3 Duplicate ACKs (Fast Retransmit/Fast Recovery): `ssthresh = cwnd / 2`, `cwnd = ssthresh` (Multiplicative Decrease)."
          ]
        },
        {
          "heading": "4. High-Yield Well-Known Port Numbers (Memorize!)",
          "table": {
            "headers": ["Port", "Protocol", "Transport", "What It Does"],
            "rows": [
              ["20 / 21", "FTP (Data / Control)", "TCP", "File Transfer Protocol (21 = commands, 20 = data)"],
              ["22", "SSH / SFTP", "TCP", "Encrypted remote shell & secure file transfer"],
              ["23", "Telnet", "TCP", "Unencrypted remote login (insecure — replaced by SSH)"],
              ["25", "SMTP", "TCP", "Sending/relaying email between mail servers (Push)"],
              ["53", "DNS", "UDP & TCP", "Domain name to IP lookup (UDP for queries; TCP for zone transfer / large replies)"],
              ["67 / 68", "DHCP", "UDP", "Dynamic IP assignment (67 = Server, 68 = Client) using DORA"],
              ["80 / 443", "HTTP / HTTPS", "TCP (QUIC UDP for HTTP/3)", "Web browsing (80 plaintext, 443 encrypted with TLS)"],
              ["110 / 143", "POP3 / IMAP", "TCP", "Retrieving email (POP3 downloads; IMAP syncs folders on server)"],
              ["161 / 162", "SNMP", "UDP", "Network device monitoring & traps"],
              ["3389", "RDP", "TCP/UDP", "Windows Remote Desktop Protocol"]
            ]
          }
        },
        {
          "heading": "5. DNS Records, DHCP DORA & HTTP Evolution",
          "bullets": [
            "DNS Record Types: `A` = IPv4 address, `AAAA` = IPv6 address, `CNAME` = Alias to another domain, `MX` = Mail server, `PTR` = Reverse lookup (IP → Domain), `NS` = Authoritative Name Server.",
            "DHCP DORA Sequence: Discover (Client broadcast) → Offer (Server) → Request (Client broadcast) → Acknowledge (Server assigns IP, Mask, Gateway, DNS).",
            "HTTP/1.1 vs HTTP/2 vs HTTP/3: HTTP/1.1 is text-based with head-of-line blocking; HTTP/2 uses binary framing & stream multiplexing over single TCP; HTTP/3 runs over QUIC (UDP + built-in TLS 1.3) to eliminate TCP head-of-line blocking."
          ]
        }
      ],
      "exam_traps": [
        "DNS uses UDP port 53 for standard queries, AND TCP port 53 for zone transfers (AXFR) or responses exceeding 512 bytes.",
        "SMTP is a PUSH protocol (sends mail client→server and server→server); POP3 and IMAP are PULL protocols (retrieve mail from mailbox).",
        "Well-known ports are `0–1023`, Registered ports are `1024–49151`, and Dynamic/Ephemeral ports are `49152–65535`."
      ],
      "quick_recap": [
        "TCP = 20B min header, 3-way handshake, reliable, flow + congestion control; UDP = 8B fixed header, fast, stateless.",
        "DHCP = DORA (UDP 67/68); SSH = 22, Telnet = 23, SMTP = 25, DNS = 53, HTTP = 80, HTTPS = 443.",
        "DNS `A` = IPv4, `AAAA` = IPv6, `MX` = Mail, `PTR` = Reverse IP lookup."
      ]
    },
    {
      "id": "net_routing_switching",
      "number": 4,
      "subject_id": 4,
      "read_minutes": 7,
      "priority": "High Importance",
      "title_en": "Switching, VLAN, ARP, STP & Routing Protocols (RIP / OSPF / BGP)",
      "title_bn": "সুইচিং, VLAN, ARP, STP ও রাউটিং প্রোটোকল (RIP/OSPF/BGP)",
      "summary": "See how switches prevent loops inside a LAN and how routers compute the shortest path across enterprise and global networks.",
      "intuition": {
        "title": "Switching vs Routing Analogy",
        "text": "Switching is like moving mail between desks inside ONE office floor using employee names (MAC addresses). Routing is like sending mail between different cities using postal ZIP codes (IP prefixes). Inside a floor, Spanning Tree (STP) blocks redundant corridors so letters don't circle forever; between cities, OSPF finds the fastest highway and BGP negotiates routes between different countries (Autonomous Systems)."
      },
      "sections": [
        {
          "heading": "1. Switching, ARP, VLANs & Spanning Tree (Layer 2)",
          "bullets": [
            "How an Ethernet Switch Learns: When a frame arrives on a port, the switch records the SOURCE MAC address in its MAC table. Then it looks up the DESTINATION MAC: if known → unicast forward to that single port; if unknown or broadcast → flood out all other ports.",
            "ARP (Address Resolution Protocol): Finds the 48-bit MAC address of a known IPv4 address on the local LAN. ARP Request = Broadcast (`FF:FF:FF:FF:FF:FF`); ARP Reply = Unicast.",
            "VLAN (Virtual LAN — IEEE 802.1Q): Logically divides ONE physical switch into multiple isolated broadcast domains (e.g., separating Bank Core Servers from Branch Guest Wi-Fi). Trunk ports carry multiple VLANs by inserting a 4-byte 802.1Q tag (12-bit VLAN ID → up to 4,096 IDs).",
            "STP (Spanning Tree Protocol — IEEE 802.1D): Redundant links between switches create Layer-2 broadcast storms! STP elects a Root Bridge (lowest Bridge ID = Priority + MAC) and puts redundant links into Blocking state to create a loop-free logical tree."
          ]
        },
        {
          "heading": "2. Routing Protocols Comparison (RIP vs OSPF vs BGP)",
          "table": {
            "headers": ["Feature", "RIP (v1/v2)", "OSPF (v2/v3)", "BGP (BGP-4)"],
            "rows": [
              ["Scope", "IGP (Intra-AS)", "IGP (Intra-AS)", "EGP (Inter-AS — backbone of the Internet)"],
              ["Algorithm Type", "Distance-Vector (Bellman-Ford)", "Link-State (Dijkstra Shortest Path First)", "Path-Vector"],
              ["Primary Metric", "Hop Count (max 15; 16 = unreachable)", "Cost = Reference BW / Interface Bandwidth", "AS-Path & Policy Attributes (Local Pref, MED)"],
              ["Transport / Port", "UDP Port 520", "Directly over IP (Protocol #89)", "TCP Port 179"],
              ["Convergence & Scale", "Slow; count-to-infinity risk; small nets", "Fast; hierarchical Areas (Area 0 backbone)", "Scales to entire global Internet"]
            ]
          }
        },
        {
          "heading": "3. Longest Prefix Matching (LPM) & ICMP",
          "intro": "When a packet's destination IP matches MULTIPLE routes in a router's table, the router ALWAYS picks the route with the LONGEST (most specific) subnet prefix!",
          "code": "Routing Table:\n  Entry A: 192.168.0.0/16   → Next-hop R1\n  Entry B: 192.168.10.0/24  → Next-hop R2\n  Entry C: 192.168.10.64/26 → Next-hop R3\n  Entry D: 0.0.0.0/0        → Next-hop ISP (Default)\n\nPacket Dest IP = 192.168.10.70:\n  Matches A (/16), B (/24), C (/26), and D (/0).\n  Winner = Entry C (/26) → Forwarded to R3! (Most specific match)"
        },
        {
          "heading": "4. Circuit Switching vs Packet Switching",
          "bullets": [
            "Circuit Switching (Traditional PSTN phone): Reserves a dedicated end-to-end physical path before transfer → fixed delay, guaranteed bandwidth, but wastes capacity during silence.",
            "Packet Switching (Internet / IP): Breaks data into packets that share links dynamically (Statistical Multiplexing) → much higher bandwidth utilization, resilient to link failure, slight variable queuing delay.",
            "ICMP (Internet Control Message Protocol): Layer-3 diagnostic protocol (no port number). Powers `ping` (Echo Request/Reply) and `traceroute` (increments IP TTL = 1, 2, 3... to trigger ICMP Time Exceeded from each router hop)."
          ]
        }
      ],
      "exam_traps": [
        "RIP max hop count is 15 — a distance of 16 means infinity (unreachable).",
        "BGP runs over TCP (port 179), RIP runs over UDP (port 520), while OSPF runs directly inside IP (Protocol 89 — neither TCP nor UDP!).",
        "Communication between two DIFFERENT VLANs requires a Layer-3 device (Router-on-a-Stick or Layer-3 Switch)."
      ],
      "quick_recap": [
        "Switch learns from SOURCE MAC, forwards by DESTINATION MAC; STP prevents L2 loops.",
        "RIP = Bellman-Ford (hops ≤ 15); OSPF = Dijkstra (cost/bandwidth); BGP = Path-Vector (TCP 179, Inter-AS).",
        "Routers always select the Longest Prefix Match (most specific `/prefix`)."
      ]
    },
    {
      "id": "net_crypto_pki",
      "number": 5,
      "subject_id": 4,
      "read_minutes": 7,
      "priority": "High Importance",
      "title_en": "Cryptography (AES/RSA/Hashing), SSL/TLS, PKI & Digital Signatures",
      "title_bn": "ক্রিপ্টোগ্রাফি (AES/RSA/Hash), SSL/TLS, PKI ও ডিজিটাল সিগনেচার",
      "summary": "Clear up symmetric vs asymmetric encryption, RSA math, digital signatures, and TLS handshakes — core knowledge for Central Bank ICT officers.",
      "intuition": {
        "title": "The Padlock Analogy for Public-Key Cryptography",
        "text": "Symmetric encryption (AES) is a vault where both people share the SAME physical key — super fast, but hard to share the key safely over the Internet. Asymmetric encryption (RSA) gives everyone an open padlock (Public Key) that anyone can snap shut, while ONLY you hold the private key that unlocks it! In real HTTPS banking, TLS uses Asymmetric crypto once at the start to agree on a secret session key, then switches to super-fast Symmetric AES for all actual data."
      },
      "sections": [
        {
          "heading": "1. The CIA Triad + Banking Security Pillars",
          "bullets": [
            "Confidentiality: Only authorized users can read data → enforced by Encryption (AES, TLS) & Access Control.",
            "Integrity: Data has not been altered in transit or at rest → enforced by Cryptographic Hashes (SHA-256), HMAC & Digital Signatures.",
            "Availability: Systems stay reachable during peak load or attack → enforced by Redundancy, Load Balancing, DDoS Mitigation & DC/DRS failover.",
            "Authentication: Proving identity ('Who are you?') → Passwords, MFA, Certificates.",
            "Non-Repudiation: Sender cannot later deny performing a transaction (critical in RTGS/SWIFT!) → enforced by Digital Signatures using the sender's Private Key."
          ]
        },
        {
          "heading": "2. Symmetric vs Asymmetric vs Cryptographic Hashing",
          "table": {
            "headers": ["Category", "Keys Used", "Speed", "Primary Security Goal", "Standard Algorithms"],
            "rows": [
              ["Symmetric Encryption", "1 shared secret key", "Very Fast (bulk data)", "Confidentiality", "AES-128/192/256 (current standard), ChaCha20, 3DES, DES (56-bit, broken)"],
              ["Asymmetric (Public-Key)", "Key Pair (Public + Private)", "Slow (100–1000× slower)", "Key Exchange, Digital Signatures, Small Secrets", "RSA (2048/4096-bit), ECC (smaller keys, same security), Diffie-Hellman (key exchange)"],
              ["Cryptographic Hash", "No key (One-way function)", "Ultra Fast", "Integrity, Password Storage, Digital Signatures", "SHA-256, SHA-3 (secure); MD5 (128-bit) & SHA-1 (160-bit) are collision-broken!"],
              ["MAC / HMAC", "Shared secret key + Hash", "Very Fast", "Integrity + Message Authentication", "HMAC-SHA256"]
            ]
          }
        },
        {
          "heading": "3. Encryption vs Digital Signature (THE #1 Exam Distinction!)",
          "table": {
            "headers": ["Goal", "Sender Uses", "Receiver Uses", "Security Properties Provided"],
            "rows": [
              ["Confidential Message (Encryption)", "Receiver's PUBLIC Key", "Receiver's PRIVATE Key", "Confidentiality ONLY (anyone has receiver's public key)"],
              ["Digital Signature (Signing)", "Sender's PRIVATE Key (on message hash)", "Sender's PUBLIC Key", "Authentication + Integrity + Non-Repudiation (NOT confidentiality!)"]
            ]
          }
        },
        {
          "heading": "4. RSA Algorithm in 4 Easy Steps (With Mini Example)",
          "code": "1) Pick two primes p, q:   p = 11, q = 17\n2) Compute modulus n & Euler totient φ(n):\n   n    = p × q = 11 × 17 = 187\n   φ(n) = (p-1)(q-1) = 10 × 16 = 160\n3) Pick public exponent e coprime to φ(n):  e = 7   (gcd(7, 160) = 1)\n4) Compute private key d such that (e × d) mod φ(n) = 1:\n   7 × 23 = 161 ≡ 1 (mod 160)  →  d = 23\n\nPublic Key = (e=7, n=187) | Private Key = (d=23, n=187)\nEncrypt message M:  C = M^e mod n\nDecrypt cipher C:   M = C^d mod n"
        },
        {
          "heading": "5. PKI, X.509 Certificates, TLS 1.3 & IPSec",
          "bullets": [
            "PKI & Certificate Authority (CA): Solves 'How do I trust this public key really belongs to bb.org.bd?' A trusted CA digitally signs an X.509 certificate binding the domain name to its public key.",
            "TLS 1.3 Handshake: Completes in just 1-RTT (faster than TLS 1.2's 2-RTT), mandates Ephemeral Diffie-Hellman (ECDHE) for Perfect Forward Secrecy (PFS — compromising a server's private key later cannot decrypt past recorded traffic!), and drops weak ciphers like RC4/SHA-1/static RSA.",
            "IPSec (Layer-3 VPN Security): Uses AH (Authentication Header — integrity & auth, NO encryption) or ESP (Encapsulating Security Payload — encryption + integrity + auth). Tunnel Mode encrypts the entire original IP packet for Site-to-Site Bank Branch VPNs; Transport Mode encrypts only the payload."
          ]
        }
      ],
      "exam_traps": [
        "Digital Signature signs the HASH of the message with the SENDER'S PRIVATE key (never encrypts the whole file with the receiver's key!).",
        "Hashing (SHA-256) is ONE-WAY — you CANNOT 'decrypt' a hash back to the original password or message.",
        "Diffie-Hellman is ONLY for key exchange (NOT encryption or signing) and is vulnerable to MITM unless combined with authentication (certificates/signatures)."
      ],
      "quick_recap": [
        "AES = standard symmetric (128/192/256-bit); RSA & ECC = asymmetric; SHA-256 = secure hash; MD5/SHA-1 = broken.",
        "Encrypt with Receiver's Public key; Sign with Sender's Private key.",
        "TLS = Asymmetric handshake + Symmetric AES bulk transfer; IPSec ESP Tunnel Mode = Bank Site-to-Site VPN."
      ]
    },
    {
      "id": "net_cyber_security",
      "number": 6,
      "subject_id": 4,
      "read_minutes": 7,
      "priority": "High Importance (Written & Viva Favorite)",
      "title_en": "Firewalls, IDS/IPS, VPN, OWASP Top 10 & Banking Cyber Defense",
      "title_bn": "ফায়ারওয়াল, IDS/IPS, VPN, OWASP Top 10 ও সাইবার আক্রমণ প্রতিরোধ",
      "summary": "Master enterprise network defense architectures, web application vulnerabilities, and Bangladesh Bank's cybersecurity expectations.",
      "intuition": {
        "title": "Defense-in-Depth Like a Real Bank Vault",
        "text": "A bank never relies on a single lock. It has perimeter guards (Outer Firewall + DDoS scrubbing), a public lobby separated from the vault (DMZ), CCTV cameras (IDS/SIEM), armed guards who stop intruders immediately (IPS), armored tunnels between branches (IPSec VPN), and strict vault access rules requiring two officers (MFA + Maker-Checker + Zero Trust)."
      },
      "sections": [
        {
          "heading": "1. Bank DMZ & Defense-in-Depth Architecture",
          "code": "[Internet] ──▶ [Outer Firewall / WAF] ──▶ [ DMZ: Public Web / Mail / API Proxy ]\n                                                     │\n                                            [Inner Firewall + IPS]\n                                                     │\n                                      [Internal LAN: Core Banking DB & SWIFT]\n                                      (NEVER directly reachable from Internet!)"
        },
        {
          "heading": "2. Firewalls, IDS vs IPS & SOC/SIEM",
          "table": {
            "headers": ["Defense Control", "Mode / Layer", "How It Protects the Network"],
            "rows": [
              ["Packet-Filtering Firewall", "Stateless (L3/L4)", "Checks each packet individually against IP/Port ACL rules; fast but ignores connection state"],
              ["Stateful Firewall", "Stateful (L3/L4)", "Tracks active TCP sessions in a state table; blocks unsolicited external replies"],
              ["NGFW (Next-Gen Firewall)", "Deep Packet (L3–L7)", "Stateful firewall + Application awareness + built-in IPS + TLS inspection + threat intel"],
              ["WAF (Web App Firewall)", "Layer 7 (HTTP/S)", "Inspects web traffic specifically to block SQL Injection, XSS, CSRF & API abuse"],
              ["IDS (Intrusion Detection)", "Passive / Out-of-band", "Monitors mirrored traffic copy and RAISES ALERTS (does not drop packets)"],
              ["IPS (Intrusion Prevention)", "Active / Inline", "Sits directly in traffic path and AUTOMATICALLY BLOCKS malicious packets in real time"],
              ["SIEM + 24×7 SOC", "Enterprise Monitoring", "Collects & correlates logs across firewalls, servers & CBS to detect anomalies (Mandated by BB ICT Guideline v4.0)"]
            ]
          }
        },
        {
          "heading": "3. OWASP Top 10 Web Attacks & Exact Defenses",
          "table": {
            "headers": ["Attack", "How It Works", "Primary Defense (Exam Answer!)"],
            "rows": [
              ["SQL Injection (SQLi)", "Attacker injects malicious SQL via user input (e.g., `' OR '1'='1 --`) to dump or alter DB", "Parameterized Queries / Prepared Statements + Input Validation + Least-Privilege DB Account"],
              ["XSS (Cross-Site Scripting)", "Injects malicious JavaScript into web pages viewed by victims to steal session cookies/tokens", "Context-Aware Output Encoding/Escaping + Content Security Policy (CSP) + `HttpOnly` Cookies"],
              ["CSRF (Cross-Site Request Forgery)", "Tricks a logged-in victim's browser into sending an unwanted authenticated request (e.g., fund transfer)", "Anti-CSRF Synchronizer Tokens + `SameSite=Strict/Lax` Cookies + Re-authentication / OTP"],
              ["Broken Access Control (IDOR)", "User changes `/account?id=101` to `id=102` and views another customer's bank data", "Server-side authorization check on EVERY request + Deny-by-default RBAC"],
              ["SSRF (Server-Side Request Forgery)", "Tricks server into fetching internal URLs (e.g., cloud metadata `169.254.169.254`)", "Strict URL allow-listing + network segmentation blocking internal metadata IPs"]
            ]
          }
        },
        {
          "heading": "4. Network Attacks, Social Engineering & Modern Controls",
          "bullets": [
            "DDoS & SYN Flood: Floods server with half-open TCP `SYN` packets to exhaust connection queue. Mitigated with SYN Cookies, rate limiting, and Anycast CDN/scrubbing centers.",
            "MITM & ARP Spoofing: Attacker sends fake ARP replies claiming to be the default gateway to intercept LAN traffic. Prevented by Dynamic ARP Inspection (DAI) & HTTPS/TLS.",
            "Phishing vs Spear Phishing vs Whaling: Phishing = mass deceptive emails; Spear Phishing = targeted at specific employees/bank staff; Whaling = targeted specifically at top executives (MD/CEO/CFO).",
            "Ransomware & Zero-Day: Ransomware encrypts files and demands payment (defend with immutable offline 3-2-1 backups + EDR + segmentation). Zero-Day = newly discovered vulnerability with NO vendor patch yet.",
            "MFA Factors: (1) Something you KNOW (password/PIN), (2) Something you HAVE (OTP token/smart card/phone), (3) Something you ARE (fingerprint/biometric).",
            "Zero Trust Architecture (ZTA): 'Never trust, always verify' — assumes breach even inside the corporate LAN; enforces continuous verification, micro-segmentation, and Least Privilege.",
            "VA vs PT (VAPT): Vulnerability Assessment (VA) scans & lists known weaknesses; Penetration Testing (PT) actively simulates an ethical attacker exploiting them to measure real risk."
          ]
        }
      ],
      "exam_traps": [
        "The #1 defense against SQL Injection is Parameterized Queries (Prepared Statements) — NOT merely escaping quotes or hiding error messages.",
        "IDS is PASSIVE (detects & alerts only); IPS is ACTIVE/INLINE (detects & blocks automatically).",
        "Setting `HttpOnly` on a session cookie stops JavaScript (XSS) from reading `document.cookie`; setting `SameSite` + Anti-CSRF token stops CSRF."
      ],
      "quick_recap": [
        "DMZ isolates public-facing web servers from internal Core Banking databases using dual firewalls.",
        "SQLi → Prepared Statements; XSS → Output Encoding + CSP + HttpOnly; CSRF → Anti-CSRF Token + SameSite.",
        "Zero Trust = 'Never trust, always verify'; MFA = 2+ distinct factors (Know / Have / Are)."
      ]
    }
  ]
};
