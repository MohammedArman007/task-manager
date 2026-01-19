import { NextResponse } from 'next/server';

// Mock data for tasks (replace with database in production)
let tasks = [
  { id: 1, title: 'Sample Task', description: 'This is a sample task', completed: false },
];

// GET /api/tasks - Retrieve all tasks
export async function GET() {
  return NextResponse.json(tasks);
}

// POST /api/tasks - Create a new task
export async function POST(request) {
  const { title, description } = await request.json();
  const newTask = {
    id: tasks.length + 1,
    title,
    description,
    completed: false,
  };
  tasks.push(newTask);
  return NextResponse.json(newTask, { status: 201 });
}