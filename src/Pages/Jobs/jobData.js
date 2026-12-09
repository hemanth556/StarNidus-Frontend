export const job = {
  id: "demo-job",
  title: "Junior React Developer",
  company: "Demo Company",
  description:
    "Build accessible interfaces, connect them to APIs, and make everyday workflows easier to use.",
  skills: ["React", "JavaScript", "CSS"],
  requirements: [
    "Build a React form with clear validation.",
    "Handle loading states and API errors.",
    "Build a layout that works on mobile.",
  ],
};

export const jobPath = `/jobs/${job.id}`;
