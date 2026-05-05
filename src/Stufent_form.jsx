import React from "react";
function StudentForm() {
    return (
        <div className="bg-red-[300px]">
            <center>
            <h1>Student Form</h1>       
            <form>
                <fieldset><legend>Student Information</legend>
                <label htmlFor="name">Name:</label>
                <input type="text" id="name" name="name" required />
                <br />      
                <label htmlFor="age">Age:</label>
                <input type="number" id="age" name="age" required />
                <br />
                <label htmlFor="grade">Grade:</label>
                <input type="text" id="grade" name="grade" required />
                <br />
                <button type="submit">Submit</button>
                </fieldset>
            </form>
            </center>
        </div>
    );
}
export default StudentForm;