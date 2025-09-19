import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';

import {
  Calendar,
  Clock,
  Edit2,
  Filter,
  MoreVertical,
  Trash2,
} from 'lucide-react';
import {
  Checkbox,
  debounce,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from '@mui/material';

import tasks from '../data.json';
import { deleteTask } from '../redux/taskSlice';
import { toast } from 'react-toastify';

const FilterTasks = ['pending', 'completed', 'overdue'];

const TaskManagement = () => {
  const [search, setSearch] = useState('');

  const [filteredTasks, setFilteredTasks] = useState([]);
  const [Tasks, setTasks] = useState([]);

  const [selectedTask, setSelectedTask] = useState([]); // contain task id's not whole object

  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedFilterTask, setSelectedFilterTask] = useState([]);

  useEffect(() => {
    if (tasks) {
      setTasks(tasks);
      setFilteredTasks(tasks);
    }
  }, [tasks]);

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'bg-red-500';
      case 'medium':
        return 'bg-yellow-500';
      case 'low':
        return 'bg-blue-500';
      default:
        return 'bg-gray-500';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'in-progress':
        return 'bg-blue-100 text-blue-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  //Searching
  const debouncedSearch = useMemo(
    () =>
      debounce((query) => {
        const filteredItems = Tasks.filter((itemRow) =>
          itemRow.title.toLowerCase().includes(query.toLowerCase())
        );
        setFilteredTasks(filteredItems);
      }, 300),
    [Tasks]
  );

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
    debouncedSearch(e.target.value);
  };

  // Checks if all rows in the filteredProducts are selected.
  const isAllSelected = selectedTask.length === filteredTasks.length;

  // Handles the selection/deselection of a row based on its id
  const handleTaskCheckbox = (id) => {
    if (selectedTask.includes(id)) {
      //if task is in selectedTask array then we have to remove it from it
      setSelectedTask(selectedTask.filter((task) => task !== id));
    } else {
      //if task is not in selectedTask array then we have to add it
      setSelectedTask([...selectedTask, id]);
    }
  };

  // Handles the selection/deselection of all rows
  const handleSelectAllRows = () => {
    if (selectedTask.length === filteredTasks.length) {
      setSelectedTask([]);
    } else {
      setSelectedTask(filteredTasks.map((task) => task.id));
    }
  };

  const handleDeleteTask = (id) => {
    if (id) {
      deleteTask(id);
      toast.success('Task has been deleted successfully!');
    }
  };

  const handleFilterTask = (filterTask) => {
    const tempSelectedFilterTask = [...selectedFilterTask];
    if (selectedFilterTask.includes(filterTask)) {
      setSelectedFilterTask(
        tempSelectedFilterTask.filter((temp) => temp !== filterTask)
      );
    } else {
      tempSelectedFilterTask.push(filterTask);
      setSelectedFilterTask(tempSelectedFilterTask);
    }
  };

  return (
    <div className='p-4 space-y-6 bg-gray-50 w-full lg:w-[70%] mx-auto mt-[30px] relative'>
      <div>
        <div className='flex w-full justify-between items-center gap-3'>
          <h1 className='text-3xl font-bold text-gray-900'>Tasks</h1>
          <Link to='/addEdit' state={0}>
            <button className='bg-blue-600 text-white p-2 rounded-lg px-3 text-base'>
              + New Task
            </button>
          </Link>
        </div>
        <div className='flex w-full justify-between items-center mt-4'>
          <input
            type='text'
            placeholder='Search tasks...'
            value={search}
            onChange={handleSearchChange}
            className='border-[1px] border-gray-300 p-[10px] rounded-md w-[87%]'
          />

          <div
            className='flex gap-1 border-[1px] border-gray-300 p-2 rounded-md'
            onClick={() => setIsFilterOpen((prev) => !prev)}
          >
            <Filter className='h-6 w-6 text-gray-400' />
            Filters
          </div>
        </div>
      </div>

      {isFilterOpen && (
        <div className='absolute right-7 top-[100px] bg-gray-50 border-[1px] border-gray-200 p-[7px] rounded'>
          {FilterTasks.map((filter) => (
            <div className='flex gap-2'>
              <input
                type='checkbox'
                key={filter}
                checked={selectedFilterTask.includes(filter)}
                onChange={() => handleFilterTask(filter)}
              />
              {filter.toUpperCase()}
            </div>
          ))}
        </div>
      )}

      <div>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell width={1}>
                <Checkbox
                  className='rounded'
                  checked={isAllSelected}
                  onChange={handleSelectAllRows}
                />
              </TableCell>
              <TableCell>Select All</TableCell>
              <TableCell></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredTasks.map((task) => (
              <TableRow key={task.id}>
                <TableCell>
                  <Checkbox
                    className='rounded'
                    checked={selectedTask.includes(task.id)}
                    onChange={() => handleTaskCheckbox(task.id)}
                  />
                </TableCell>
                <TableCell>
                  <div>
                    <div className='flex items-center gap-3 mb-1'>
                      <span
                        className={`w-2 h-2 rounded-full ${getPriorityColor(
                          task.priority
                        )}`}
                      ></span>
                      <h3 className='font-semibold text-gray-900'>
                        {task.title}
                      </h3>
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-semibold ${getStatusColor(
                          task.status
                        )}`}
                      >
                        {task.status}
                      </span>
                    </div>
                    <p className='text-sm text-gray-600'>{task.description}</p>
                    <div className='flex items-center gap-4 mt-2 text-sm text-gray-500'>
                      <div className='flex items-center gap-1'>
                        <Calendar className='w-4 h-4' />
                        {task.dueDate}
                      </div>
                      <div className='flex items-center gap-1'>
                        <Clock className='w-4 h-4' />
                        {task.assignee}
                      </div>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <div className='flex items-center gap-2'>
                    <Link to='/addEdit' state={task.id}>
                      <button className='p-2 hover:bg-gray-100 rounded-lg'>
                        <Edit2 className='w-4 h-4 text-gray-400' />
                      </button>
                    </Link>
                    <button className='p-2 hover:bg-gray-100 rounded-lg'>
                      <Trash2
                        className='w-4 h-4 text-gray-400'
                        onClick={() => handleDeleteTask(task.id)}
                      />
                    </button>
                    <button className='p-2 hover:bg-gray-100 rounded-lg'>
                      <MoreVertical className='w-4 h-4 text-gray-400' />
                    </button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default TaskManagement;
