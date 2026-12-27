import smartIncubator from "../assets/projects/smart-incubator.jpg";
import portalBTO from "../assets/projects/portal-bto.jpg";
import homelab from "../assets/projects/homelab.svg";

export const HERO_CONTENT = `I am an IT-Operations who loves to automate things and make life easier for everyone, wether it's a simple bash script or a complex CI/CD pipeline, I am always looking for ways to improve and optimize the way we work.`;
export const ABOUT_TEXT = `I am a DevOps Engineer at MoraRepublic, an Indonesian telecom and fiber internet company. I build and run Kubernetes and virtualization platforms, automate deployments with GitOps and CI/CD, and manage how traffic reaches our applications through F5 and Kong. I work mostly with GKE, Rancher, Harvester, Nutanix, Argo CD, GitLab CI, Jenkins, and Ansible. I started in IT operations, so I care about keeping systems reliable and easy to maintain. I love learning new things, and I believe everything can be learned with time and effort.`;

export const EXPERIENCES = [
  {
    year: "Dec 2025 - Present",
    role: "DevOps Engineer",
    company: "MoraRepublic",
    description: `I work on the platform side: Kubernetes clusters on GKE and Rancher, virtual machines on Harvester and Nutanix, storage on Longhorn and Ceph, CI/CD pipelines with GitLab CI and Jenkins, and application traffic through F5.`,
    technologies: ["Kubernetes", "GKE", "Rancher", "Argo CD", "Kong", "Harvester", "Nutanix", "Longhorn", "Ceph", "GitLab CI", "Jenkins", "Ansible", "F5"],
  },
  {
    year: "2023 - Nov 2025",
    role: "Operations Engineer",
    company: "BRI",
    description: `Our team was responsible for several BRI applications, including two super apps (BRILINK & BRISPOT) used by millions of users, plus BRISURF and BRIGUNA DIGITAL. We were responsible to monitor, troubleshoot, deploy, and maintain the applications.`,
    technologies: ["Linux", "Databases", "Python", "Ansible", "Docker", "OpenShift", "Grafana"],
  },
  {
    year: "2019 - 2021",
    role: "Lab Computer Assistant",
    company: "Sebelas Maret University",
    description: `Maintained and managed the computer lab, including troubleshooting hardware and software issues, installing updates, and providing technical support to students and faculty.`,
    technologies: ["Hardware", "Software", "Networking"],
  },
  {
    year: "2020 - 2020",
    role: "Intern Odoo Developer",
    company: "Cendana Teknika Utama",
    description: `Designed and developed applications using Odoo. We create restaurant management system which include POS, Menu Management, and Order Management, which streamline the order system between the waiter and the kitchen.`,
    technologies: ["Odoo", "Javascript"],
  },
];

export const PROJECTS = [
  {
    title: "Self-Hosted Homelab",
    image: homelab,
    description:
      "A home server that replaces cloud password management and photo backup. I run Vaultwarden behind a Caddy reverse proxy with internal HTTPS, and reach it over LAN or Tailscale without opening any public ports. Immich backs up 2,600+ photos and videos from my phone. When a mobile app update broke the sync, I traced it to a version mismatch, backed up the PostgreSQL database, and upgraded the server across two major versions with no data loss.",
    technologies: ["Linux", "Docker", "Caddy", "Tailscale", "PostgreSQL", "Immich", "Vaultwarden"],
  },
  {
    title: "Portal BTO",
    image: portalBTO,
    description:
      "Dashboard for BTO team to  make life easier. We use it for presence, handover, patching database, server inventory, and many more. We use React, flask, mysql, and redis for this project. The project is deployed using docker and OKD.",
    technologies: ["React", "Flask", "MySQL", "Redis", "Docker", "OKD"],
  },
  {
    title: "Smart Egg Incubator",
    image: smartIncubator,
    description:
      "A smart egg incubator that monitors temperature, humidity, and egg turning which sends real-time alerts to the user's phone. The system is built base on fuzzy logic using Node MCU, DHT22, and a servo motor. I use Thingspeak for data collection and for alerting I use Telegram Bot.",
    technologies: ["Arduino", "C++", "Thingspeak", "Telegram Bot"],
  },
];

export const CONTACT = {
  phoneNo: "+6289672286014",
  email: "azizdafaputra@gmail.com",
};
