export class Course {
    constructor(
        public id: string,
        public name: string,
        public days: string[],
        public start: string,
        public end: string,
        public creditHours: number,
        public instructor: string
    ) {}

    // Encapsulation: method to get formatted timing
    public getDisplayTiming(): string {
        return `${this.start} - ${this.end}`;
    }

    // Encapsulation: method to get formatted days
    public getDisplayDays(): string {
        return this.days.join(", ");
    }

    // Serialization method
    public toPlainObject(): any {
        return {
            id: this.id,
            name: this.name,
            days: this.days,
            start: this.start,
            end: this.end,
            creditHours: this.creditHours,
            instructor: this.instructor
        };
    }
}
