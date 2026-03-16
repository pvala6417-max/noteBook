import React, { useState } from "react";

const NoteApp = () => {
  const [Heading, setHeading] = useState('');
  const [Notes, setNotes] = useState('');
  const [Tasks, setTasks] = useState([]);

  function submitform() {
    const newTask = { Title: Heading, topics: Notes };

    console.log("task created:", newTask);

    setTasks([...Tasks, newTask]);


    setHeading('');
    setNotes('');
  }

  console.log(Tasks);

  return (
    <>
      <section className="lg:flex  items-center justify-center">
        {/* Add Task */}
        <div className="w-1/2 h-screen flex items-center justify-center">
          <form
            className="bg-[#222] rounded-xl p-6"
            onSubmit={(e) => {
              e.preventDefault();
              submitform();
            }}
          >
            <h1 className="text-center text-3xl font-bold text-amber-600">
              Create Your Notes
            </h1>

            <input
              type="text"
              className="bg-[#555] px-4 font-bold py-2 outline-none text-white rounded-md block my-4 w-96 focus:ring-2 focus:ring-amber-600"
              placeholder="Heading"
              value={Heading}
              onChange={(e) => setHeading(e.target.value)}
            />

            <textarea
              rows="10"
              className="bg-[#555] px-4 py-2 outline-none text-white rounded-md block my-4 w-96 focus:ring-2 focus:ring-amber-600"
              placeholder="Topics...."
              value={Notes}
              onChange={(e) => setNotes(e.target.value)}
            ></textarea>

            <input
              type="submit"
              value="Create Note"
              className="w-96 px-4 py-2 rounded-md bg-amber-600 active:scale-95 active:bg-amber-100 active:text-amber-600"
            />
          </form>
        </div>

        {/* Create Note */}
<div className="lg:w-1/2 h-screen max-lg:border-t-2 lg:border-l-2 border-dashed border-black bg-gray-300 p-6 flex justify-center gap-6 flex-wrap overflow-auto">

  {Tasks.map((task, id) => {
    return (
      <div key={id} className="w-72 h-72 bg-white shadow-2xl rounded-2xl relative flex items-center justify-center">

        <img
          src="./p.png"
          alt="pin"
          className="w-10 h-10 absolute -top-3 left-1/2 -translate-x-1/2 z-10"
        />

        <div className="bg-orange-100 rounded-2xl w-60 h-60 p-4">
          
          <h1 className="text-center text-black text-xl font-semibold py-2">
            {task.Title}
          </h1>

          <p className="text-md text-gray-400 font-medium">
            {task.topics}
            
          </p>

        </div>

      </div>
    );
  })}

</div>


      </section>
    </>
  );
};

export default NoteApp;