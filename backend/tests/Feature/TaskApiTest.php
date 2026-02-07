<?php

namespace Tests\Feature;

use App\Models\Task;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class TaskApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_user_can_list_only_their_tasks(): void
    {
        $user = User::factory()->create();
        $other = User::factory()->create();
        Task::factory()->count(2)->create(['user_id' => $user->id]);
        Task::factory()->count(3)->create(['user_id' => $other->id]);

        Sanctum::actingAs($user);

        $response = $this->getJson('/api/tasks');

        $response->assertStatus(200);
        $this->assertCount(2, $response->json());
    }

    public function test_user_can_create_task(): void
    {
        $user = User::factory()->create();
        Sanctum::actingAs($user);

        $response = $this->postJson('/api/tasks', [
            'title' => 'Nueva tarea',
            'description' => 'Algo por hacer',
            'status' => 'pending',
        ]);

        $response->assertStatus(201)
            ->assertJsonFragment(['title' => 'Nueva tarea', 'status' => 'pending']);
    }

    public function test_task_requires_title(): void
    {
        $user = User::factory()->create();
        Sanctum::actingAs($user);

        $response = $this->postJson('/api/tasks', [
            'description' => 'Sin titulo',
        ]);

        $response->assertStatus(422);
    }

    public function test_task_status_validation(): void
    {
        $user = User::factory()->create();
        Sanctum::actingAs($user);

        $response = $this->postJson('/api/tasks', [
            'title' => 'Tarea',
            'status' => 'invalid',
        ]);

        $response->assertStatus(422);
    }

    public function test_user_can_update_own_task(): void
    {
        $user = User::factory()->create();
        $task = Task::factory()->create(['user_id' => $user->id, 'status' => 'pending']);
        Sanctum::actingAs($user);

        $response = $this->putJson("/api/tasks/{$task->id}", [
            'status' => 'done',
        ]);

        $response->assertStatus(200)
            ->assertJsonFragment(['status' => 'done']);
    }

    public function test_user_cannot_update_others_task(): void
    {
        $user = User::factory()->create();
        $other = User::factory()->create();
        $task = Task::factory()->create(['user_id' => $other->id]);
        Sanctum::actingAs($user);

        $response = $this->putJson("/api/tasks/{$task->id}", [
            'status' => 'done',
        ]);

        $response->assertStatus(403);
    }
}
