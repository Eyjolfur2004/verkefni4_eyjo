import { NextResponse } from "next/server";
import type { Todo } from "@/types/todo";

let todos: Todo[] = [];

export async function GET() {
  return NextResponse.json(todos);
}

export async function POST(request: Request) {
  const body = await request.json();
  const todo: Todo = {
    id: Date.now().toString(),
    text: body.text,
    completed: false,
  };
  todos.push(todo);
  return NextResponse.json(todo, { status: 201 });
}

export async function PUT(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  todos = todos.map((todo) =>
    todo.id === id ? { ...todo, completed: !todo.completed } : todo
  );
  return NextResponse.json(todos);
}

export async function DELETE(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  todos = todos.filter((todo) => todo.id !== id);
  return NextResponse.json(todos);
}
