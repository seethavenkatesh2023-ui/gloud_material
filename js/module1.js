const siteName = `Gloud Academy`;

function userName(name){
    return `Welcome, ${name}!`;
}

class Course {
    constructor(coursename){
        this.coursename = coursename;
    }
    show() {
        console.log(`Course: ${this.coursename}`);
        
    }
};

module.exports = {siteName,userName,Course};