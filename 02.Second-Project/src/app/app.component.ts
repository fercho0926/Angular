import { Component, OnInit } from '@angular/core';

interface WorkoutSet {
  reps: number;
  weight: number;
}

interface WorkoutEntry {
  id: string;
  date: string;
  exercise: string;
  sets: WorkoutSet[];
  notes?: string;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent implements OnInit {
  readonly storageKey = 'gym-tracker-workouts-v1';

  exercises = ['Bench Press', 'Squat', 'Deadlift', 'Shoulder Press', 'Pull Up'];

  selectedExercise = this.exercises[0];
  notes = '';
  draftSets: WorkoutSet[] = [{ reps: 10, weight: 20 }];

  workouts: WorkoutEntry[] = [];

  ngOnInit(): void {
    this.loadWorkouts();
  }

  addSet(): void {
    this.draftSets.push({ reps: 8, weight: 20 });
  }

  removeSet(index: number): void {
    if (this.draftSets.length > 1) {
      this.draftSets.splice(index, 1);
    }
  }

  saveWorkout(): void {
    const cleanSets = this.draftSets
      .map((set) => ({
        reps: Number(set.reps),
        weight: Number(set.weight),
      }))
      .filter((set) => set.reps > 0 && set.weight >= 0);

    if (!this.selectedExercise || cleanSets.length === 0) {
      return;
    }

    const entry: WorkoutEntry = {
      id: crypto.randomUUID(),
      date: new Date().toISOString(),
      exercise: this.selectedExercise,
      sets: cleanSets,
      notes: this.notes.trim(),
    };

    this.workouts = [entry, ...this.workouts];
    this.persistWorkouts();
    this.resetForm();
  }

  deleteWorkout(id: string): void {
    this.workouts = this.workouts.filter((workout) => workout.id !== id);
    this.persistWorkouts();
  }

  getTotalVolume(workout: WorkoutEntry): number {
    return workout.sets.reduce((acc, set) => acc + set.reps * set.weight, 0);
  }

  getBestWeight(exercise: string): number {
    const exerciseWorkouts = this.workouts.filter((workout) => workout.exercise === exercise);
    const weights = exerciseWorkouts.flatMap((workout) => workout.sets.map((set) => set.weight));

    return weights.length ? Math.max(...weights) : 0;
  }

  getWorkoutCount(exercise: string): number {
    return this.workouts.filter((workout) => workout.exercise === exercise).length;
  }

  trackByIndex(index: number): number {
    return index;
  }

  private resetForm(): void {
    this.selectedExercise = this.exercises[0];
    this.notes = '';
    this.draftSets = [{ reps: 10, weight: 20 }];
  }

  private loadWorkouts(): void {
    const rawData = localStorage.getItem(this.storageKey);

    if (!rawData) {
      return;
    }

    try {
      const parsed = JSON.parse(rawData) as WorkoutEntry[];
      this.workouts = Array.isArray(parsed) ? parsed : [];
    } catch {
      this.workouts = [];
    }
  }

  private persistWorkouts(): void {
    localStorage.setItem(this.storageKey, JSON.stringify(this.workouts));
  }
}
