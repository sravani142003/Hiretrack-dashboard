
const router = require("express").Router();

let jobList = [];

router.get("/applications", (req, res) => {
  res.json(jobList);
});

router.post("/applications", (req, res) => {

  const company = req.body.company;
  const role = req.body.role;
  const status = req.body.status || "Applied";

  if (!company || !role) {
    return res.status(400).json({
      message: "Company and Role required"
    });
  }

  const newJob = {
    id: Date.now(),
    company,
    role,
    status
  };

  jobList.push(newJob);

  res.json(newJob);
});

router.delete("/applications/:id", (req, res) => {

  const id = Number(req.params.id);

  jobList = jobList.filter(job => job.id !== id);

  res.json({ message: "Deleted successfully" });
});

module.exports = router;
