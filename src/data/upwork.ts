// Client feedback and figures read from the signed-in Upwork profile on
// 2026-12-01. Quotes are copied word for word, spelling included; `excerpt`
// marks consecutive sentences taken from a longer review. Never reword one.

export interface Review {
  id: string;
  quote: string;
  contract: string;
  period: string;
  excerpt?: boolean;
}

export const upwork = {
  url: "https://www.upwork.com/freelancers/~01b8aa2b53db9555d2",
  listedAs: "Muhammad Kashif J.",
  readOn: "December 2026",
  stats: [
    { value: "100%", label: "Job Success on Upwork" },
    { value: "38", label: "Upwork jobs" },
    { value: "2,602", label: "hours worked there" },
    { value: "28", label: "contracts rated 5.0" },
  ],
  reviews: [
    {
      id: "partner",
      quote:
        "We've had the privilege of working with this incredibly talented developer for over two years now, and we're consistently impressed by his unwavering dedication to his craft. His work ethic is nothing short of remarkable and his ability to deliver high-quality code, even under tight deadlines, is exceptional. He's more than just a developer, he's a trustworthy partner who's always available, demonstrating an eagerness to offer assistance whenever needed.",
      contract: "MERN & MEVN Stack",
      period: "Jan 2022 – Jun 2023",
      excerpt: true,
    },
    {
      id: "vision",
      quote:
        "His ability to translate my vision into tangible deliverable's was impressive. I always recommend his work to anyone that is looking to hire a developer and I am definitely going to working with him again in the future.",
      contract: "Expert ReactJS Developer",
      period: "Aug 2020 – Jun 2023",
      excerpt: true,
    },
    {
      id: "fast",
      quote:
        "Asif did an excelent job, communicantion was very fluid, he did the job very fast and exactly as I requested. He has strong technical skills, good attitude and delivers with quality, highly recommended and will definitively hire again.",
      contract: "React developer needed",
      period: "Mar 2020",
    },
    {
      id: "devops",
      quote:
        "He was able to deliver the code on time and knows his stuff well. He’s willing to help and answer any questions I have. Great job!",
      contract: "DevOps with ReactJS and MongoDB experience",
      period: "Dec 2022",
    },
    {
      id: "collaborator",
      quote:
        "A true creative, Muhammad helped me chisel out my big vision into real, tangible assets that I can now use to portray my brand to the world. He always listened to me, gave honest feedback, and was very collaborative.",
      contract: "Frontend Next.js, Tailwind CSS Expert",
      period: "Jun 2021",
      excerpt: true,
    },
    {
      id: "jitsi",
      quote:
        "It was a pleasure working with Asif. He grasps concepts very quickly and is able to implement them smoothly. He is knowledgeable and works in accordance with the allocated time.",
      contract:
        "Refine a current Jitsi Installation - NodeJS, React, CSS, HTML, SocketIO",
      period: "Aug 2020",
    },
    {
      id: "node",
      quote:
        "Asif is committed to the job and has an excellent grasp of Node and Javascript in general",
      contract: "MERN fullstack developer for bug fixing",
      period: "Mar – Apr 2020",
    },
    {
      id: "more-work",
      quote: "Work well done, Asif! More work coming your way!",
      contract: "MERN fullstack developer for bug fixing",
      period: "Mar 2020",
    },
    {
      id: "mobile",
      quote:
        "Great experience working with Asif, very dedicated and knowledgeable, already planning more work together! Thank you very much Asif!",
      contract: "Fixes to React Native Mobile App (React+node+mongodb)",
      period: "May – Jun 2020",
    },
    {
      id: "early",
      quote:
        "Asif is very professional in his work. Great communication and great dedication to the work. Delivered before time.",
      contract: "React and Node developer needed",
      period: "Mar 2020",
    },
    {
      id: "paypal",
      quote:
        "Muhammad integrated PayPal gateway on our website using React and NodeJs, his full stack development skills were good and his communication was excellent. Thanks!",
      contract: "Payment system Integration (Node.js and React.js)",
      period: "Jan 2021",
    },
    {
      id: "extra-mile",
      quote:
        "I am extremely happy with Asif work. He goes the extra mile to make sure the matches with ur expectations. Very professional. I recommend 100%",
      contract: "React.js",
      period: "Aug 2020",
    },
  ] satisfies Review[],
};

export const reviewsById = (ids: string[]): Review[] =>
  ids.flatMap((id) => upwork.reviews.filter((r) => r.id === id));
