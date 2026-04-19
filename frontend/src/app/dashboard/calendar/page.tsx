"use client";

import { useEffect, useState } from "react";
import { ChevronRight, ChevronLeft, Calendar as CalendarIcon, Clock, AlertCircle } from "lucide-react";

export default function CalendarPage() {
  const [tasks, setTasks] = useState<any[]>([]);
  const [currentDate, setCurrentDate] = useState(new Date());

  const fetchTasks = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch("http://localhost:5000/api/tasks", {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        setTasks(await res.json());
      }
    } catch (e) {}
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const tasksByDate = tasks.reduce((acc, task) => {
    const date = new Date(task.dueDate).toISOString().split("T")[0];
    if (!acc[date]) acc[date] = [];
    acc[date].push(task);
    return acc;
  }, {} as Record<string, any[]>);

  const getDaysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
  const getFirstDayOfMonth = (year: number, month: number) => new Date(year, month, 1).getDay();

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);

  // Previous month padding
  const prevMonthLastDay = new Date(year, month, 0).getDate();
  const prevMonthPadding = Array.from({ length: firstDay }, (_, i) => ({
    day: prevMonthLastDay - firstDay + i + 1,
    currentMonth: false,
    date: new Date(year, month - 1, prevMonthLastDay - firstDay + i + 1)
  }));

  // Current month days
  const currentMonthDays = Array.from({ length: daysInMonth }, (_, i) => ({
    day: i + 1,
    currentMonth: true,
    date: new Date(year, month, i + 1)
  }));

  // Next month padding
  const nextMonthPadding = Array.from({ length: 42 - (prevMonthPadding.length + currentMonthDays.length) }, (_, i) => ({
    day: i + 1,
    currentMonth: false,
    date: new Date(year, month + 1, i + 1)
  }));

  const allDays = [...prevMonthPadding, ...currentMonthDays, ...nextMonthPadding];

  const changeMonth = (offset: number) => {
    const newDate = new Date(year, month + offset, 1);
    setCurrentDate(newDate);
  };

  const monthName = currentDate.toLocaleString("ar-SA", { month: 'long', year: 'numeric' });

  return (
    <div className="space-y-8 flex flex-col h-full max-w-7xl mx-auto animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row justify-between items-end gap-6 text-right">
        <div className="order-2 md:order-1">
          <h1 className="text-4xl font-black text-white tracking-tight leading-none mb-3">التقويم الزمني</h1>
          <p className="text-slate-500 font-medium">نظرة شاملة على جدولك الزمني ومهامك المجدولة.</p>
        </div>
        
        <div className="flex items-center gap-4 bg-[#0B1121] border border-slate-800 p-2 rounded-2xl shadow-xl order-1 md:order-2">
           <button 
            onClick={() => changeMonth(1)}
            className="p-3 bg-slate-800 hover:bg-slate-700 rounded-xl transition-all text-slate-300"
          >
             <ChevronRight className="h-5 w-5" />
           </button>
           <span className="text-lg font-black text-white px-4 min-w-[140px] text-center">{monthName}</span>
           <button 
            onClick={() => changeMonth(-1)}
            className="p-3 bg-slate-800 hover:bg-slate-700 rounded-xl transition-all text-slate-300"
          >
             <ChevronLeft className="h-5 w-5" />
           </button>
        </div>
      </div>

      <div className="flex-1 bg-[#0B1121]/80 backdrop-blur-xl rounded-[2.5rem] border border-slate-800/60 overflow-hidden flex flex-col shadow-2xl">
        {/* Header */}
        <div className="grid grid-cols-7 border-b border-slate-800/60 bg-[#070B14]/80">
          {["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"].map((day, idx) => (
            <div key={day} className={`py-6 text-center text-xs font-black tracking-widest uppercase ${idx === 0 || idx === 6 ? 'text-slate-500' : 'text-slate-300'} border-l border-slate-800/40 last:border-0`}>
              {day}
            </div>
          ))}
        </div>

        {/* Grid cells */}
        <div className="flex-1 grid grid-cols-7 bg-[#030712]/40 select-none">
          {allDays.map((dayObj, index) => {
            const dateKey = dayObj.date.toISOString().split("T")[0];
            const dayTasks = tasksByDate[dateKey] || [];
            const isToday = dayObj.date.toDateString() === new Date().toDateString();

            return (
              <div key={index} className={`group relative p-4 border-l border-b border-slate-800/40 last:border-l-0 min-h-[140px] hover:bg-slate-800/20 transition-all duration-300 overflow-hidden ${!dayObj.currentMonth ? 'opacity-30' : ''}`}>
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-blue-500/0 group-hover:via-blue-500/20 transition-all duration-300" />
                
                <div className="relative mb-4 flex justify-between items-center">
                  <span className={`text-sm font-black transition-all ${isToday ? 'bg-blue-600 text-white w-9 h-9 flex items-center justify-center rounded-2xl shadow-xl shadow-blue-500/40' : 'text-slate-500 group-hover:text-slate-200'}`}>
                    {dayObj.day}
                  </span>
                  {dayTasks.length > 0 && <span className="h-1.5 w-1.5 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]" />}
                </div>
                
                <div className="relative space-y-2 overflow-y-auto max-h-[85px] custom-scrollbar scrollbar-hide">
                  {dayTasks.map((t: any) => (
                    <div 
                      key={t.id} 
                      title={t.description || t.title}
                      className={`group/task text-[10px] p-2 px-3 rounded-xl font-bold truncate backdrop-blur-md border transition-all hover:scale-[1.02] active:scale-95
                        ${t.priority === 'HIGH' ? 'bg-red-500/10 text-red-400 border-red-500/10' : t.priority === 'LOW' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/10' : 'bg-blue-500/10 text-blue-400 border-blue-500/10'}
                        ${t.status === 'COMPLETED' ? 'opacity-50 line-through grayscale' : ''}
                      `}
                    >
                      {t.title}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
