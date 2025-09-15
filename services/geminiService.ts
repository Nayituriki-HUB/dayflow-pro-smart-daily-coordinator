
import { GoogleGenAI } from "@google/genai";
import { Task } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // In a real app, you might want to handle this more gracefully.
  // For this context, we assume the API_KEY is always available.
  console.warn("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

export const suggestTimeSlot = async (tasks: Task[], newTaskTitle: string): Promise<string[]> => {
  if (!API_KEY) return ["09:00 AM", "12:30 PM", "04:00 PM"]; // Fallback for missing key

  const existingSchedule = tasks.map(task => `- ${task.title} at ${task.time}`).join('\n');
  const prompt = `
    Based on the following existing schedule, suggest 3 suitable time slots for a new task titled "${newTaskTitle}".
    Avoid conflicts and suggest logical times (e.g., not at 3 AM unless specified).
    Return only a comma-separated list of times (e.g., "09:00 AM, 12:30 PM, 04:00 PM").

    Existing Schedule:
    ${existingSchedule.length > 0 ? existingSchedule : 'The schedule is currently empty.'}
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    const text = response.text;
    return text.split(',').map(s => s.trim());
  } catch (error) {
    console.error("Error suggesting time slot:", error);
    return ["09:00 AM", "12:30 PM", "04:00 PM"]; // Fallback on error
  }
};

export const getWellnessTip = async (): Promise<string> => {
    if (!API_KEY) return "Remember to stay hydrated and take short breaks!"; // Fallback

    const prompt = "Provide a short, actionable wellness tip for someone busy managing their day. The tip should be encouraging and concise (less than 20 words).";

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: { thinkingConfig: { thinkingBudget: 0 } }
      });
      return response.text.trim();
    } catch (error) {
      console.error("Error getting wellness tip:", error);
      return "Remember to stay hydrated and take short breaks!";
    }
};

export const rescheduleDay = async (tasks: Task[]): Promise<Task[]> => {
    if (!API_KEY) return tasks; // Fallback

    const taskJson = JSON.stringify(tasks.map(({ id, title, category }) => ({ id, title, category })));
    const prompt = `
        Here is a list of tasks for the day in JSON format:
        ${taskJson}

        A change in schedule requires re-arranging the entire day. Please intelligently reschedule these tasks.
        Assign a new, logical time (e.g., "09:00 AM") for each task.
        Return the rescheduled tasks as a JSON array with the same structure, but with the 'time' property updated for each task.
        Example output format: [{"id":"1","title":"...","category":"...","time":"10:00 AM"}, ...]
    `;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });
        
        const jsonString = response.text.trim().replace(/```json/g, '').replace(/```/g, '');
        const rescheduledTaskData = JSON.parse(jsonString) as {id: string, time: string}[];
        
        return tasks.map(originalTask => {
            const rescheduled = rescheduledTaskData.find(t => t.id === originalTask.id);
            return rescheduled ? { ...originalTask, time: rescheduled.time } : originalTask;
        });
    } catch (error) {
        console.error("Error rescheduling day:", error);
        return tasks;
    }
};
