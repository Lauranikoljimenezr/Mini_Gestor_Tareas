<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Task;
use App\Events\TaskChanged;

class TaskController extends Controller
{
    public function index(Request $request)
    {
        return response()->json(
            $request->user()->tasks()->latest()->get()
        );
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'status' => 'in:pending,in_progress,done'
        ]);

        $task = Task::create([
            'title' => $validated['title'],
            'description' => $validated['description'] ?? null,
            'status' => $validated['status'] ?? 'pending',
            'user_id' => $request->user()->id
        ]);

        TaskChanged::dispatch($task, 'created');

        return response()->json($task, 201);
    }
    public function update(Request $request, Task $task)
{
   
    if ($task->user_id !== $request->user()->id) {
        return response()->json(['message' => 'No autorizado'], 403);
    }

    $validated = $request->validate([
        'title' => 'sometimes|required|string|max:255',
        'description' => 'nullable|string',
        'status' => 'in:pending,in_progress,done'
    ]);

    $task->update($validated);

    TaskChanged::dispatch($task, 'updated');

    return response()->json($task);
}

public function destroy(Request $request, Task $task)
{
    
    if ($task->user_id !== $request->user()->id) {
        return response()->json(['message' => 'No autorizado'], 403);
    }

    $payload = $task->replicate();
    $task->delete();

    TaskChanged::dispatch($payload, 'deleted');

    return response()->json(['message' => 'Tarea eliminada']);
}

}
