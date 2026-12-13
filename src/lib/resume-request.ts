import { site } from "@/content/site";

const subject = `Résumé request: ${site.name}`;
const body = `Hi ${site.name.split(" ")[0]},

I'd like a copy of your résumé.

Name:
Company:
Role I'm hiring for:

Thanks!`;

/** Opens a pre-written email asking for the résumé. */
export const resumeRequestHref = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
