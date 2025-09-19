import TextField from '@mui/material/TextField';
import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import tasks from '../data.json';
import { MenuItem } from '@mui/material';
import Select from '@mui/material/Select';
import { addTask, updateTask } from '../redux/taskSlice';
import { toast } from 'react-toastify';

const AddOrEditTask = () => {
  const { state } = useLocation();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('medium');
  const [dueDate, setDueDate] = useState('');
  const [status, setStatus] = useState('high');

  useEffect(() => {
    if (state) {
      const data = tasks.find((t) => t.id === state);

      setTitle(data.title);
      setDescription(data.description);
      setPriority(data.priority);
      setDueDate(data.dueDate);
      setStatus(data.status);
    } else {
      clearStates();
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (state) {
      updateTask({
        title,
        description,
        priority,
        dueDate,
        status,
      });
      toast.success('Task has been update successfully!');
    } else {
      addTask({
        id: Date.now(),
        title,
        description,
        priority,
        dueDate,
        status,
      });
      toast.success('Task has been added successfully!');
      clearStates();
    }
  };

  const clearStates = () => {
    setTitle('');
    setDescription('');
    setPriority('');
    setDueDate('');
    setStatus('');
  };

  return (
    <div className='p-4 space-y-6 bg-gray-50 w-[35%] mx-auto mt-5'>
      <h1 className='text-3xl font-bold text-gray-900 text-center'>
        {state ? 'Edit Task' : 'New Task'}
      </h1>
      <form onSubmit={handleSubmit}>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-3 p-4'>
          <label htmlFor='title' className='text-lg'>
            Title
          </label>
          <TextField value={title} onChange={(e) => setTitle(e.target.value)} />

          <label htmlFor='description' className='text-lg'>
            Description
          </label>
          <TextField
            rows={2}
            maxRows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <label htmlFor='dueDate' className='text-lg'>
            DueDate
          </label>
          <input
            type='date'
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className='border-[1px] border-gray-300 rounded p-2'
          />

          <label htmlFor='priority' className='text-lg'>
            Priority
          </label>
          <Select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <MenuItem value='high'>High</MenuItem>
            <MenuItem value='medium'>Medium</MenuItem>
            <MenuItem value='low'>Low</MenuItem>
          </Select>

          <label htmlFor='status' className='text-lg'>
            Status
          </label>
          <Select value={status} onChange={(e) => setStatus(e.target.value)}>
            <MenuItem value='in-progress'>In Progress</MenuItem>
            <MenuItem value='pending'>Pending</MenuItem>
            <MenuItem value='completed'>Completed</MenuItem>
          </Select>

          <br />
        </div>
        <div className='flex w-full justify-center items-center gap-1'>
          <Link to='/tasks'>
            <button className='bg-blue-600 text-white p-2 rounded-lg px-16 text-[1.2rem] text-center'>
              Back
            </button>
          </Link>
          <button
            className='bg-blue-600 text-white p-2 rounded-lg px-16 text-[1.2rem] text-center'
            type='submit'
          >
            Save
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddOrEditTask;
