const Groq = require("groq-sdk");
const Task = require("../models/Task");
const Project = require("../models/Project");

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

const buildContext = (tasks, projects) => {
  const pendingTasks = tasks.filter((t) => !t.completed);
  const completedTasks = tasks.filter((t) => t.completed);

  const now = new Date();
  let overdueSections = [];
  const projectsSummary = projects.map((p) => {
    const total = p.sections.length;
    const done = p.sections.filter((s) => s.completed).length;
    const progress = total === 0 ? 0 : Math.round((done / total) * 100);

    p.sections.forEach((s) => {
      if (!s.completed && s.deadline && new Date(s.deadline) < now) {
        overdueSections.push(`"${s.title}" in project "${p.name}"`);
      }
    });

    return `- "${p.name}": ${progress}% complete (${done}/${total} sections)`;
  });

  const tasksSummary =
    tasks.length === 0
      ? "No tasks yet."
      : tasks
          .map(
            (t) =>
              `- "${t.title}" [${t.priority} priority] - ${t.completed ? "completed" : "pending"}`
          )
          .join("\n");

  return `You are the AI Assistant inside LifeOS, a personal productivity app. You have access to the user's REAL current data below. Answer their question using ONLY this data — be specific, mention actual task/project names when relevant, and keep responses concise (2-4 sentences max) and friendly.

USER'S TASKS (${tasks.length} total, ${pendingTasks.length} pending, ${completedTasks.length} completed):
${tasksSummary}

USER'S PROJECTS (${projects.length} total):
${projectsSummary.length > 0 ? projectsSummary.join("\n") : "No projects yet."}

OVERDUE SECTIONS: ${overdueSections.length > 0 ? overdueSections.join(", ") : "None"}`;
};

// POST /api/ai/chat
const chat = async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || !message.trim()) {
      return res.status(400).json({ message: "Message is required" });
    }

    const tasks = await Task.find({ userId: req.userId });
    const projects = await Project.find({ userId: req.userId });

    const context = buildContext(tasks, projects);

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        { role: "system", content: context },
        { role: "user", content: message },
      ],
      temperature: 0.7,
      max_tokens: 300,
    });

    const responseText = completion.choices[0].message.content;

    res.status(200).json({ response: responseText });
  } catch (error) {
    console.error("AI Error:", error.message);
    res.status(500).json({
      message: "AI service error",
      error: error.message,
    });
  }
};

module.exports = { chat };