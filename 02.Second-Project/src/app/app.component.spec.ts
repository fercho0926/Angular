import { TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';

import { AppComponent } from './app.component';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormsModule],
      declarations: [AppComponent],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should save one workout entry', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;

    app.selectedExercise = 'Squat';
    app.draftSets = [{ reps: 5, weight: 60 }];
    app.notes = 'Buen día';

    app.saveWorkout();

    expect(app.workouts.length).toBe(1);
    expect(app.workouts[0].exercise).toBe('Squat');
  });
});
