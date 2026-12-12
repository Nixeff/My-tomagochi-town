export class Citizen {
    constructor(age) {
        this.gender = Math.random() < 0.5 ? "male" : "female";
        const { fname, lname } = this.nameGenerator(this.gender); 
        this.fname = fname;
        this.lname = lname;
        this.name = fname + " " + lname;
        this.age = age;
        this.happiness = 100; // Probably wont do anything for a while
        this.preferedNumberOfKids = Math.floor(Math.random()*3)
        if (age < 2) {
            this.profession = "child";
        } else {
            this.profession = "unemployed";
        }
    }

    nameGenerator(gender){
        let firstNames = []
        const lastNames = ["Smith", "Johnson", "Williams", "Brown", "Jones", "Miller", "Davis", "Garcia", "Rodriguez", "Martinez", "Hernandez", "Lopez", "Gonzalez", "Wilson", "Anderson", "Thomas"];
        switch (gender){
            case "male":
                firstNames = ["Noah", "Ludwig", "David", "Liam", "Mateo", "Oliver", "Elijah", "Lucas", "Gabriel", "Ethan", "James", "Alexander", "Daniel", "Samuel", "Henry", "Leo", "Isaac", "Adrian", "Felix", "Oscar", "Julian", "Theo"];
                break;
            case "female":
                firstNames = ["Sofia", "Emma", "Lucia", "Alice", "Diana", "Fiona", "Hannah", "Mia", "Olivia", "Ava", "Isabella", "Elena", "Maya", "Amara", "Clara", "Nora", "Layla", "Chloe", "Zoe", "Grace", "Julia", "Valentina"];
                break;
        }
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