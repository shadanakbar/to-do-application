import React, { useEffect, useState } from 'react'
import { MdAddTask } from "react-icons/md";
import { FaTasks } from "react-icons/fa";
import { ToastContainer, toast, Bounce } from 'react-toastify';
import { getDatabase, push, ref, set, onValue, remove, update } from "firebase/database";
import { MdDeleteForever } from "react-icons/md";
import { TbEdit } from "react-icons/tb";
import { MdOutlineDone } from "react-icons/md";
import { GrUpdate } from "react-icons/gr";


const Input = () => {

    const [Todo, setTodo] = useState("")
    const [Todos, setTodos] = useState([])
    const [editbtn, setEditbtn] = useState(false)
    const [editbtnID, setEditbtnID] = useState(1)
    const [editbtnTask, setEditbtnTask] = useState("")


    const notify = () => toast.error('Please Enter Your Task!', {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "colored",
        transition: Bounce,
    });

    const success = () => toast.success('Task Added Successfully', {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "colored",
        transition: Bounce,
    });

    const Updated = () => toast.success('Task Updated Successfully', {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "colored",
        transition: Bounce,
    });

    const info = () => toast.info('Task Completed Successfully', {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
        transition: Bounce,
    });

    const warn = () => toast.warn('Task Deleted Successfully', {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
        transition: Bounce,
    });


    const heandelChange = (e) => {
        setTodo(e.target.value)
    }

    const heandelClick = () => {
        if (!Todo) {
            notify()
        } else {
            const db = getDatabase();
            set(push(ref(db, 'Todo/')), {
                TodoName: Todo
            }).then(() => {
                success()
                setTodo("")
            });
        }
    }

    useEffect(() => {
        const db = getDatabase();
        const todoRef = ref(db, 'Todo/');
        onValue(todoRef, (snapshot) => {
            const Arr = [];
            snapshot.forEach((item) => {
                Arr.push({ value: item.val(), id: item.key })
            });
            setTodos(Arr)
        });
    }, [])

    function handelDone(id) {
        const db = getDatabase();
        const todoRef = ref(db, 'Todo/' + id);
        remove(todoRef);
        info()
    }

    function handelDelete(id) {
        const db = getDatabase();
        const todoRef = ref(db, 'Todo/' + id);
        remove(todoRef);
        warn()
    }

    function handleEdit(value, id) {
        setEditbtn(!editbtn)
        setEditbtnTask(value)
        setEditbtnID(id)
    }

    function heandelUpdate(e) {
        e.preventDefault()
        const db = getDatabase();
        update(ref(db, 'Todo/' + editbtnID), {
            TodoName: editbtnTask
        }).then(() => {
            Updated()
            setEditbtn(false)
            setEditbtnTask("")
            setEditbtnID(1)
        });
    }


    return (
        <div>
            <h1 className='text-4xl font-bold py-10 bg-cyan-400 w-[600px] pl-30 m-auto rounded-tl-[40px] rounded-tr-[40px] flex items-center gap-4'>
                <FaTasks />
                To Do Application
            </h1>
            <div className='bg-[#1e293b] text-white p-15 rounded-br-[40px] rounded-bl-[40px] w-[600px] m-auto'>
                <ToastContainer
                    position="top-right"
                    autoClose={5000}
                    hideProgressBar={false}
                    newestOnTop
                    closeOnClick
                    rtl={false}
                    pauseOnFocusLoss
                    draggable
                    pauseOnHover
                    theme="colored"
                    transition={Bounce}
                />
                {
                    !editbtn ?
                        <label htmlFor="input" className='flex items-center gap-2 text-[20px]'>
                            <MdAddTask />
                            Enter Your Task
                        </label>
                        :
                        <label htmlFor="input" className='flex items-center gap-2 text-[20px]'>
                            <GrUpdate className='text-[16px]' />
                            Update Your Task
                        </label>
                }
                {
                    !editbtn ?
                        <input type="text" value={Todo} placeholder='Enter Your Task' className='mt-2 block bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-md pl-2.5 h-10 w-full text-[18px]' onChange={heandelChange} />
                        :
                        <input type="text" value={editbtnTask} placeholder='Update Your Task' className='mt-2 block bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-md pl-2.5 h-10 w-full text-[18px]' onChange={(e) => setEditbtnTask(e.target.value)} />
                }
                {
                    !editbtn ?
                        <button className='cursor-pointer m-auto block mt-6 px-8 py-3 bg-white/20 border border-white/30 rounded-xl text-white hover:bg-cyan-400/90 hover:text-black duration-500 linear text-[18px] hover:font-semibold' onClick={heandelClick}>Submit</button>
                        :
                        <button className='cursor-pointer m-auto block mt-6 px-8 py-3 bg-green-400 border border-white/30 rounded-xl text-black hover:bg-[#08A04B] hover:text-white duration-500 linear text-[18px] hover:font-semibold' onClick={heandelUpdate}>Update</button>
                }

                <ul className="mt-6 rounded-lg bg-gray-700 text-white">
                    {Todos.map((item, index) => {
                        return (
                            <li key={index} className="w-full px-4 py-2 border-b rounded-t-lg border-gray-600 flex items-center justify-between">
                                {item.value.TodoName}
                                <div className='flex gap-4'>
                                    <div onClick={() => handelDone(item.id)} className='cursor-pointer p-2 rounded-full text-lg bg-green-400 text-black hover:bg-green-500'><MdOutlineDone /></div>
                                    <div onClick={() => handleEdit(item.value.TodoName, item.id)} className='cursor-pointer p-2 rounded-full text-lg bg-amber-100 text-black hover:bg-amber-50'><TbEdit /></div>
                                    <div onClick={() => handelDelete(item.id)} className='cursor-pointer p-2 rounded-full text-lg bg-red-400 text-black hover:bg-red-500'><MdDeleteForever /></div>
                                </div>
                            </li>
                        )
                    })}
                </ul>

                <button className='block m-auto mt-6'>
                    <a href="https://to-do-rafin-default-rtdb.firebaseio.com/" className='underline' target="blank">Click Me For Database</a>
                </button>
            </div>
        </div>
    )
}

export default Input

// Database Link: https://to-do-rafin-default-rtdb.firebaseio.com/
