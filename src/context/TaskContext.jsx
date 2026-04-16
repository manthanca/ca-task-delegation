import React, { createContext, useContext, useState, useEffect } from 'react';
import { db } from '../lib/db';
import { useLiveQuery } from 'dexie-react-hooks';

const TaskContext = createContext();

export const TaskProvider = ({ children }) => {
  const tasks = useLiveQuery(() => db.tasks.toArray()) || [];
  const teamMembers = useLiveQuery(() => db.users.toArray()) || [];

  const addTask = async (taskData) => {
    await db.tasks.add({
      ...taskData,
      status: 'Pending',
      createdAt: new Date().toISOString(),
      logs: [] // Timer logs
    });
  };

  const updateTaskStatus = async (taskId, status) => {
    await db.tasks.update(taskId, { status });
  };

  const startTask = async (taskId) => {
    const task = await db.tasks.get(taskId);
    const newLog = { start: new Date().toISOString() };
    const logs = [...(task.logs || []), newLog];
    await db.tasks.update(taskId, { status: 'In Progress', logs });
  };

  const endTask = async (taskId) => {
    const task = await db.tasks.get(taskId);
    const logs = [...(task.logs || [])];
    const lastLog = logs[logs.length - 1];
    if (lastLog && !lastLog.end) {
      lastLog.end = new Date().toISOString();
      const duration = (new Date(lastLog.end) - new Date(lastLog.start)) / 1000;
      const totalTime = (task.totalTime || 0) + duration;
      await db.tasks.update(taskId, { status: 'Completed', logs, totalTime });
    }
  };

  const deleteMember = async (id) => {
    await db.users.delete(id);
  };

  const addMember = async (member) => {
    await db.users.add(member);
  };

  return (
    <TaskContext.Provider value={{ 
      tasks, 
      teamMembers, 
      addTask, 
      updateTaskStatus, 
      startTask, 
      endTask,
      addMember,
      deleteMember
    }}>
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = () => useContext(TaskContext);
