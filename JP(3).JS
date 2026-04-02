interface Job {
  title: string;
  company: string;
  salary: string;
  location: string;
}

const jobs: Job[] = [
  { title: "Developer", company: "TCS", salary: "3 LPA", location: "Chennai" },
  { title: "Tester", company: "Infosys", salary: "4 LPA", location: "Bangalore" }
];

let savedJobs: Job[] = [];

const jobList = document.getElementById("jobList")!;
const savedList = document.getElementById("savedJobs")!;
const searchInput = document.getElementById("search") as HTMLInputElement;
const companyFilter = document.getElementById("companyFilter") as HTMLSelectElement;

function displayJobs(data: Job[]) {
  jobList.innerHTML = "";

  data.forEach(job => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <h3>${job.title}</h3>
      <p>${job.company}</p>
      <p>${job.salary}</p>
      <p>${job.location}</p>
      <button onclick='saveJob(${JSON.stringify(job)})'>Save</button>
    `;

    jobList.appendChild(card);
  });
}

function saveJob(job: Job) {
  savedJobs.push(job);
  displaySavedJobs();
}

function displaySavedJobs() {
  savedList.innerHTML = "";

  savedJobs.forEach(job => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <h3>${job.title}</h3>
      <p>${job.company}</p>
    `;

    savedList.appendChild(card);
  });
}

searchInput.addEventListener("input", () => {
  const value = searchInput.value.toLowerCase();

  const filtered = jobs.filter(job =>
    job.title.toLowerCase().includes(value)
  );

  displayJobs(filtered);
});

companyFilter.addEventListener("change", () => {
  const value = companyFilter.value;

  const filtered = jobs.filter(job =>
    value === "" || job.company === value
  );

  displayJobs(filtered);
});

displayJobs(jobs);