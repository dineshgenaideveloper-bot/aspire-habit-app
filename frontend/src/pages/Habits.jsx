import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  getHabitsApi,
  createHabitApi,
  updateHabitApi,
  completeHabitApi,
  deleteHabitApi,
} from "../api/habitApi";
import {
  Briefcase,
  Code2,
  Tractor,
  Wrench,
  Building2,
  Plus,
  Pencil,
  Trash2,
  CheckCircle2,
  X,
} from "lucide-react";
import Button from "../components/atoms/Button";

const emptyForm = {
  title: "",
  description: "",
  workType: "IT",
  habitCategory: "Productivity",
  goalType: "daily",
  priority: "Medium",
  reminderTime: "",
  targetDaysPerWeek: 7,
};

const workTypeOptions = [
  {
    value: "IT",
    label: "IT Professional",
    icon: Code2,
    suggestions: [
      "Code review daily",
      "Learn one technical concept",
      "Avoid screen for 10 minutes every hour",
      "Update task board",
    ],
  },
  {
    value: "CIVIL",
    label: "Civil Worker",
    icon: Building2,
    suggestions: [
      "Check safety helmet",
      "Review site checklist",
      "Track material usage",
      "Daily site progress notes",
    ],
  },
  {
    value: "FARMER",
    label: "Farmer",
    icon: Tractor,
    suggestions: [
      "Check crop health",
      "Water plants on schedule",
      "Track fertilizer usage",
      "Inspect field boundaries",
    ],
  },
  {
    value: "MECHANIC",
    label: "Mechanic",
    icon: Wrench,
    suggestions: [
      "Clean tools after work",
      "Check pending repairs",
      "Update service records",
      "Inspect safety gear",
    ],
  },
];

const Habits = () => {
  const [habits, setHabits] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingHabit, setEditingHabit] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);

  const selectedWorkType = workTypeOptions.find(
    (item) => item.value === form.workType
  );

  const fetchHabits = async () => {
    try {
      setLoading(true);
      const res = await getHabitsApi();
      setHabits(res.data.data || []);
    } catch (error) {
      alert(error.response?.data?.message || "Failed to load habits");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHabits();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const openCreateForm = () => {
    setEditingHabit(null);
    setForm(emptyForm);
    setShowForm(true);
  };

  const openEditForm = (habit) => {
    setEditingHabit(habit);
    setForm({
      title: habit.title || "",
      description: habit.description || "",
      workType: habit.workType || "IT",
      habitCategory: habit.habitCategory || "Productivity",
      goalType: habit.goalType || "daily",
      priority: habit.priority || "Medium",
      reminderTime: habit.reminderTime || "",
      targetDaysPerWeek: habit.targetDaysPerWeek || 7,
    });
    setShowForm(true);
  };

  const useSuggestion = (text) => {
    setForm({
      ...form,
      title: text,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title || !form.workType) {
      alert("Title and work type are required");
      return;
    }

    try {
      if (editingHabit) {
        await updateHabitApi(editingHabit._id, form);
      } else {
        await createHabitApi(form);
      }

      setShowForm(false);
      setEditingHabit(null);
      setForm(emptyForm);
      fetchHabits();
    } catch (error) {
      alert(error.response?.data?.message || "Failed to save habit");
    }
  };

  const completeHabit = async (id) => {
    await completeHabitApi(id);
    fetchHabits();
  };

  const deleteHabit = async (id) => {
    if (!window.confirm("Delete this habit?")) return;
    await deleteHabitApi(id);
    fetchHabits();
  };

  return (
    <div className="habits-page">
      <section className="habit-hero">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span className="eyebrow">Personal habit engine</span>
          <h1>Build habits based on your work type</h1>
          <p>
            Select IT, Civil, Farmer, or Mechanic and create habits that match
            your daily routine.
          </p>
        </motion.div>

        <motion.button
          className="floating-add-btn"
          onClick={openCreateForm}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Plus />
          New Habit
        </motion.button>
      </section>

      <section className="work-type-grid">
        {workTypeOptions.map((item) => {
          const Icon = item.icon;
          const count = habits.filter((h) => h.workType === item.value).length;

          return (
            <motion.div
              key={item.value}
              className="work-type-card"
              whileHover={{ y: -6 }}
            >
              <Icon />
              <h3>{item.label}</h3>
              <p>{count} habits</p>
            </motion.div>
          );
        })}
      </section>

      {loading ? (
        <div className="empty-state">Loading habits...</div>
      ) : habits.length === 0 ? (
        <div className="empty-state">
          <Briefcase size={42} />
          <h2>No habits yet</h2>
          <p>Create your first work-based habit.</p>
          <Button onClick={openCreateForm}>Create Habit</Button>
        </div>
      ) : (
        <div className="habit-grid">
          {habits.map((habit, index) => (
            <motion.div
              className="habit-card premium"
              key={habit._id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <div className="habit-card-top">
                <span className={`priority ${habit.priority?.toLowerCase()}`}>
                  {habit.priority}
                </span>
                <span className="work-pill">{habit.workType}</span>
              </div>

              <h3>{habit.title}</h3>
              <p>{habit.description || "No description added"}</p>

              <div className="habit-meta">
                <span>{habit.habitCategory}</span>
                <span>{habit.goalType}</span>
                <span>{habit.targetDaysPerWeek} days/week</span>
              </div>

              <div className="streak-box">
                <strong>🔥 {habit.streakCount}</strong>
                <span>Current streak</span>
              </div>

              <div className="habit-actions">
                <button onClick={() => completeHabit(habit._id)}>
                  <CheckCircle2 size={18} />
                  Done
                </button>

                <button onClick={() => openEditForm(habit)}>
                  <Pencil size={18} />
                  Edit
                </button>

                <button className="danger" onClick={() => deleteHabit(habit._id)}>
                  <Trash2 size={18} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      <AnimatePresence>
        {showForm && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.form
              className="habit-modal"
              onSubmit={handleSubmit}
              initial={{ opacity: 0, scale: 0.92, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 30 }}
            >
              <div className="modal-header">
                <div>
                  <h2>{editingHabit ? "Update Habit" : "Create Habit"}</h2>
                  <p>Make your habit clear, measurable, and work-specific.</p>
                </div>

                <button type="button" onClick={() => setShowForm(false)}>
                  <X />
                </button>
              </div>

              <label>What type of user are you?</label>
              <div className="choice-grid">
                {workTypeOptions.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      type="button"
                      key={item.value}
                      className={form.workType === item.value ? "active" : ""}
                      onClick={() =>
                        setForm({ ...form, workType: item.value })
                      }
                    >
                      <Icon />
                      {item.label}
                    </button>
                  );
                })}
              </div>

              <label>Suggested habits for {selectedWorkType?.label}</label>
              <div className="suggestion-list">
                {selectedWorkType?.suggestions.map((item) => (
                  <button
                    type="button"
                    key={item}
                    onClick={() => useSuggestion(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>

              <div className="form-grid">
                <div className="form-control full">
                  <label>Habit title</label>
                  <input
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    placeholder="Example: Review site checklist"
                    required
                  />
                </div>

                <div className="form-control full">
                  <label>Habit details</label>
                  <textarea
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    placeholder="Describe when, why, and how you will do this habit"
                  />
                </div>

                <div className="form-control">
                  <label>Category</label>
                  <select
                    name="habitCategory"
                    value={form.habitCategory}
                    onChange={handleChange}
                  >
                    <option>Health</option>
                    <option>Skill</option>
                    <option>Productivity</option>
                    <option>Safety</option>
                    <option>Learning</option>
                    <option>Work Discipline</option>
                    <option>Finance</option>
                    <option>Other</option>
                  </select>
                </div>

                <div className="form-control">
                  <label>Goal type</label>
                  <select
                    name="goalType"
                    value={form.goalType}
                    onChange={handleChange}
                  >
                    <option value="daily">Daily</option>
                    <option value="weekly">Weekly</option>
                  </select>
                </div>

                <div className="form-control">
                  <label>Priority</label>
                  <select
                    name="priority"
                    value={form.priority}
                    onChange={handleChange}
                  >
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                  </select>
                </div>

                <div className="form-control">
                  <label>Reminder time</label>
                  <input
                    type="time"
                    name="reminderTime"
                    value={form.reminderTime}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-control full">
                  <label>Target days per week</label>
                  <input
                    type="range"
                    name="targetDaysPerWeek"
                    min="1"
                    max="7"
                    value={form.targetDaysPerWeek}
                    onChange={handleChange}
                  />
                  <strong>{form.targetDaysPerWeek} days/week</strong>
                </div>
              </div>

              <div className="modal-actions">
                <button type="button" onClick={() => setShowForm(false)}>
                  Cancel
                </button>

                <button type="submit">
                  {editingHabit ? "Update Habit" : "Save Habit"}
                </button>
              </div>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Habits;