import React, { useState } from "react";
import { X } from "lucide-react";

const App = () => {
  const [title, setTitle] = useState("");
  const [Details, setDetails] = useState("");

  const [Notes, setNotes] = useState([]);
  const SubmitHandler = (e) => {
    e.preventDefault();
    const newNote = [...Notes];

    newNote.push({ title, Details });
    setNotes(newNote);

    setTitle("");
    setDetails("");
  };

  const deleteNote = (index) => {
    const newNote = [...Notes];
    newNote.splice(index, 1);
    setNotes(newNote);
  }
  return (
    <div className="bg-black text-white gap-4 lg:flex  p-10 h-screen">
      <form
        onSubmit={(e) => {
          SubmitHandler(e);
        }}
        className="flex flex-col items-start gap-4 lg:w-1/2"
      >
        <h1 className="text-3xl font-bold mb-4">Add Notes</h1>
        <input
          type="text"
          placeholder="Enter Your Note Heading"
          className="border-2 border-white w-full font-medium rounded-md px-4 py-2 outline-none"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
          }}
        />
        <textarea
          placeholder="Notes Details"
          className="border-2 border-white rounded-md px-4 py-2 w-full h-32 font-medium outline-none"
          value={Details}
          onChange={(e) => {
            setDetails(e.target.value);
          }}
        ></textarea>
        <button
          onClick={() => console.log("BUTTON CLICKED")}
          className="active:scale-75 bg-white text-black px-4 py-2 w-full outline-none rounded-md font-medium"
        >
          Add Note
        </button>
      </form>
      <div className="lg:w-1/2 p-10 lg:border-l-2">
        <h1 className="text-3xl font-bold mb-4">Your Notes</h1>
        <div className="flex flex-wrap mt-5 h-full overflow-auto gap-4">
          {Notes.map(function (ilem, index) {
            return (
              <div
                key={index}
                className="flex justify-between item-start relative h-52 w-40 p-4 text-black flex-col rounded-xl bg-cover bg-[url(https://www.nicepng.com/png/detail/67-679001_notes-document-notepad-office-reminder-sticky-note-paper.png)]"
              >
                <h3 className="mt-5 leading-tight text-lg font-extrabold">
                  {ilem.title}
                </h3>
                <p className="text-medium mt-5 leading-tight text-gray-700">
                  {ilem.Details}
                </p>
                <button onClick={() => deleteNote(index)} className="bg-red-600 rounded text-xs font-bold cursor-pointer active:scale-75 text-white ml-3 mb-1 py-1 ">Delete</button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default App;
