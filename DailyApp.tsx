import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { CheckCircle2, Circle, Trash2, Clock } from 'lucide-react';

export default function DailyGoalsApp() {
  const [goals, setGoals] = useState([]);
  const [newGoal, setNewGoal] = useState('');
  const [score, setScore] = useState(null);
  const [reminderTime, setReminderTime] = useState('22:00'); // default 10 PM

  // Load saved data
  useEffect(() => {
    const savedGoals = localStorage.getItem('dailyGoals');
    const savedTime = localStorage.getItem('reminderTime');
    if (savedGoals) setGoals(JSON.parse(savedGoals));
    if (savedTime) setReminderTime(savedTime);
  }, []);

  // Save data
  useEffect(() => {
    localStorage.setItem('dailyGoals', JSON.stringify(goals));
    localStorage.setItem('reminderTime', reminderTime);
  }, [goals, reminderTime]);

  // Reminder system (checks every minute)
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const current = now.toTimeString().slice(0, 5);
      if (current === reminderTime) {
        const completed = goals.filter((g) => g.done).length;
        const total = goals.length;
        const result = total > 0 ? Math.round((completed / total) * 100) : 0;
        setScore(result);
        alert(`⏰ Reminder Time! You completed ${completed}/${total} tasks (${result}%)`);
      }
    }, 60000);
    return () => clearInterval(interval);
  }, [goals, reminderTime]);

  const addGoal = () => {
    if (newGoal.trim() === '') return;
    setGoals([...goals, { text: newGoal, done: false }]);
    setNewGoal('');
  };

  const toggleGoal = (index) => {
    const updated = [...goals];
    updated[index].done = !updated[index].done;
    setGoals(updated);
  };

  const deleteGoal = (index) => {
    const updated = goals.filter((_, i) => i !== index);
    setGoals(updated);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 to-sky-200 flex flex-col items-center p-4 pb-20">
      <motion.h1
        className="text-3xl font-bold mb-4 mt-6 text-sky-800"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        🌞 Daily Goals Tracker
      </motion.h1>

      <div className="flex gap-2 w-full max-w-md">
        <Input
          placeholder="Add your goal (e.g. Exercise 20 mins)"
          value={newGoal}
          onChange={(e) => setNewGoal(e.target.value)}
          className="flex-1 border-sky-400 focus:ring-sky-500"
        />
        <Button onClick={addGoal} className="bg-sky-600 hover:bg-sky-700">Add</Button>
      </div>

      <div className="mt-6 w-full max-w-md space-y-3">
        {goals.length === 0 && (
          <p className="text-gray-600 text-center italic">No goals yet. Add one!</p>
        )}
        {goals.map((goal, i) => (
          <Card
            key={i}
            className={`transition transform hover:scale-[1.02] shadow-md ${goal.done ? 'bg-green-100' : 'bg-white'}`}
          >
            <CardContent className="flex justify-between items-center p-3">
              <div
                className="flex items-center gap-2 cursor-pointer"
                onClick={() => toggleGoal(i)}
              >
                {goal.done ? (
                  <CheckCircle2 className="text-green-600" />
                ) : (
                  <Circle className="text-gray-400" />
                )}
                <span className={`${goal.done ? 'line-through text-gray-500' : ''}`}>{goal.text}</span>
              </div>
              <Button size="icon" variant="ghost" onClick={() => deleteGoal(i)}>
                <Trash2 className="text-red-500" size={18} />
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-8 w-full max-w-md text-center bg-white shadow-lg rounded-2xl p-4">
        <p className="text-sky-700 font-semibold mb-2 flex justify-center items-center gap-2">
          <Clock size={18} /> Set Reminder Time
        </p>
        <Input
          type="time"
          value={reminderTime}
          onChange={(e) => setReminderTime(e.target.value)}
          className="max-w-[160px] mx-auto border-sky-400"
        />
      </div>

      {score !== null && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-8 bg-white shadow-lg rounded-2xl p-4 w-full max-w-md text-center"
        >
          <p className="text-lg font-semibold text-sky-800">🌙 Today’s Score</p>
          <p className="text-3xl font-bold text-green-600">{score}%</p>
        </motion.div>
      )}

      <p className="mt-10 text-gray-500 text-sm text-center">
        App automatically checks your progress at your chosen time and shows your score 💪
      </p>
    </div>
  );
}
