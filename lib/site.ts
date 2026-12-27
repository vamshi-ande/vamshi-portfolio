export const site = {
  name: "Vamshi Ande",
  role: "Full-Stack Software Engineer",
  url: "https://andevamshi.in",
  location: "Hyderabad, India",
  email: "vamshi@andevamshi.in",
  title: "Vamshi Ande. From pixels to products.",
  description:
    "Vamshi Ande is a designer-minded full-stack software engineer in Hyderabad. This is the story of how a UI developer became someone who builds whole products.",
  resumeUrl: "/vamshi-ande-resume.pdf",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/vamshi-ande-70122514a/", handle: "in/vamshi-ande" },
    { label: "GitHub", href: "https://github.com/vamshi-ande", handle: "vamshi-ande" },
    { label: "Instagram", href: "https://www.instagram.com/andevamshi28/", handle: "@andevamshi28" },
    { label: "WhatsApp", href: "https://wa.me/917893143843?text=Hi%20Vamshi", handle: "Message me" },
  ],
} as const;

/** The original portrait. The plum of the shirt is where the site's palette comes from. */
export const portrait = { src: "/portrait/vamshi.webp", alt: "Vamshi Ande resting his chin on his fist, looking straight at the camera, in a plum shirt", w: 861, h: 976 };

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/experience", label: "Experience" },
  { href: "/work", label: "My Work" },
  { href: "/contact", label: "Contact" },
] as const;

/** Reasons to write. Shared by the contact form and the action that validates it. */
export const enquiries = ["Recruitment", "Freelance project", "Collaboration", "Something else"] as const;
