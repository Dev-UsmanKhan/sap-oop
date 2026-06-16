import { Course } from "./Course";

// Inheritance: StudentCourse inherits from Course
export class StudentCourse extends Course {
    constructor(
        id: string,
        name: string,
        days: string[],
        start: string,
        end: string,
        creditHours: number,
        instructor: string,
        public picked: boolean
    ) {
        // Calling parent constructor
        super(id, name, days, start, end, creditHours, instructor);
    }

    // Polymorphism / Method Overriding
    public getDisplayTiming(): string {
        return `${super.getDisplayTiming()} (Student)`;
    }
}
