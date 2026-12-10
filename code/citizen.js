export class Citizen {
    constructor(age) {
        const { fname, lname } = this.nameGenerator(); //weird
        this.fname = fname;
        this.lname = lname;
        this.name = fname + " " + lname;
        this.age = age;
        this.happiness = 100; // Probably wont do anything for a while
        if (age < 2) {
            this.profession = "child";
        } else {
            this.profession = "unemployed";
        }
    }

    nameGenerator(){
        const firstNames = ["Alice", "Bob", "Charlie", "Diana", "Ethan", "Fiona", "George", "Hannah", "Ludwig", "Mia", "Noah", "Olivia", "Paul", "Quinn", "Riley", "Sophia"];
        const lastNames = ["Smith", "Johnson", "Williams", "Brown", "Jones", "Miller", "Davis", "Garcia", "Rodriguez", "Martinez", "Hernandez", "Lopez", "Gonzalez", "Wilson", "Anderson", "Thomas"];
        const fname = firstNames[Math.floor(Math.random() * firstNames.length)];
        const lname = lastNames[Math.floor(Math.random() * lastNames.length)];
        return { fname, lname };
    }

    ageOneYear() {
        this.age++;
        if (this.profession === "child" && this.age >= 2) {
            console.log(`${this.fname} ${this.lname} has grown up and is now unemployed.`);
            this.profession = "unemployed";
        }
    }
    eat() {
        // Logic for eating, e.g., increasing health or happiness
    }
    employ(profession) {
        if (this.age >= 2) {
            this.profession = profession;
        } else {
            console.log(`${this.fname} ${this.lname} is too young to be employed.`);
        }
    }
}