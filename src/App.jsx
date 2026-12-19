import React, { useState } from "react";
import deleteIcon from "./assets/svgs/delete.svg";
import editIcon from "./assets/svgs/edit.svg";

const App = () => {
  const [value, setValue] = useState("");
  const [todos, setTodos] = useState([]);

  const handleInput = (e) => {
    setValue(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (value) {
      setTodos([...todos, value]);
      setValue("");
    }
  };

  const handleDelete = (ind) => {
    setTodos((prevTodos) => prevTodos.filter((_, idx) => idx !== ind));
  };

  const handleEdit = (ind) => {
    if (!value) {
      setValue(todos[ind]);
      setTodos((prevTodos) => prevTodos.filter((_, idx) => idx !== ind));
    }
  };

  return (
    <>
      <div className="main-container h-screen w-full overflow-hidden bg-[#F1F5F2] text-[#1F2D2B] flex flex-col justify-start items-center px-4 py-8">
        <div className="form-container w-full max-w-md max-h-full flex flex-col bg-[#FFFFFF] border border-[#2A9D8F]/20 rounded-2xl p-6 shadow-xl shadow-[#1F2D2B]/5">
          {/* Pinned Header & Form (always at top) */}
          <div className="shrink-0">
            <h1 className="text-2xl font-bold tracking-tight text-center mb-5 text-[#1F2D2B]">
              My <span className="text-[#2A9D8F]">Tasks</span>
            </h1>

            <form onSubmit={handleSubmit} className="flex gap-2 mb-5">
              <input
                type="text"
                placeholder="Enter Todo..."
                value={value}
                onChange={handleInput}
                className="flex-1 bg-[#F1F5F2]/80 border border-[#1F2D2B]/15 rounded-xl px-4 py-2.5 text-sm text-[#1F2D2B] placeholder-[#1F2D2B]/45 focus:outline-none focus:border-[#2A9D8F] focus:bg-[#FFFFFF] transition-colors"
              />
              <button
                type="submit"
                className="bg-[#2A9D8F] text-[#FFFFFF] font-semibold text-sm px-5 py-2.5 rounded-xl hover:bg-[#23867a] active:scale-95 transition-all cursor-pointer whitespace-nowrap shadow-sm"
              >
                Add Todo
              </button>
            </form>
          </div>

          <ul className="todo-scroll w-full flex-1 overflow-y-auto flex flex-col gap-2.5 pr-1.5">
            {todos.map((e, ind) => {
              return (
                <li
                  key={ind}
                  className="group w-full px-4 py-3 rounded-xl bg-[#F1F5F2]/70 border border-[#1F2D2B]/10 flex items-center justify-between gap-3 hover:border-[#2A9D8F]/50 transition-colors"
                >
                  <span className="text-sm break-words flex-1">{e}</span>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      onClick={() => {
                        handleEdit(ind);
                      }}
                      title="Edit"
                      className="p-2 rounded-lg hover:bg-[#2A9D8F]/15 transition-colors cursor-pointer"
                    >
                      <img
                        src={editIcon}
                        alt="Edit"
                        className="w-4 h-4 opacity-70 hover:opacity-100 transition-opacity"
                      />
                    </button>
                    <button
                      onClick={() => {
                        handleDelete(ind);
                      }}
                      title="Delete"
                      className="p-2 rounded-lg hover:bg-[#E76F51]/15 transition-colors cursor-pointer"
                    >
                      <img
                        src={deleteIcon}
                        alt="Delete"
                        className="w-4 h-4 opacity-70 hover:opacity-100 transition-opacity"
                      />
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </>
  );
};

export default App;
