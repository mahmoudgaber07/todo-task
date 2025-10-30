"use client";

import { useSelector, useDispatch } from "react-redux";
import { type RootState } from "../redux/store";
import { setQuery } from "../redux/searchSlice";
import { useDeleteTask, useTasks, useUpdateTask } from "../hooks/useTask";
import { TaskColumn } from "./TaskColumn";
import { DragDropContext, type DropResult } from "@hello-pangea/dnd";
import { openModal } from "../redux/taskSlice";

export const Board = () => {
    const { data: tasks = [] } = useTasks();
    const { mutate: updateTask } = useUpdateTask();
    const { mutate: deleteTask } = useDeleteTask();
    const dispatch = useDispatch();
    const searchQuery = useSelector((state: RootState) => state.search.query);

    const filteredTasks = tasks.filter((task) =>
        task.title.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const statuses = ["backlog", "inprogress", "review", "done"] as const;

    const handleDragEnd = (result: DropResult) => {
        const { destination, draggableId } = result;
        if (!destination) return;

        const taskId = parseInt(draggableId, 10);
        if (isNaN(taskId)) return;

        updateTask({
            id: taskId,
            changes: { status: destination.droppableId as any },
        });
    };
    const handleEdit = (task: any) => {
        dispatch(openModal(task));
    };

    const handleDelete = (id: number) => {
        deleteTask(id);
    };

    return (
        <div className="container my-5">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <input
                    type="text"
                    placeholder="Search by task title..."
                    className="form-control w-50"
                    value={searchQuery}
                    onChange={(e) => dispatch(setQuery(e.target.value))}
                />
                <button className="btn btn-primary" onClick={() => dispatch(openModal(null))}>
                    Add Task
                </button>
            </div>

            <DragDropContext onDragEnd={handleDragEnd}>
                <div className="row g-3">
                    {statuses.map((status) => (
                        <div key={status} className="col-12 col-md-3">
                            <TaskColumn
                                title={status}
                                columnId={status}
                                tasks={filteredTasks.filter((task) => task.status === status)}
                                onEdit={handleEdit}
                                onDelete={handleDelete}
                            />
                        </div>
                    ))}
                </div>
            </DragDropContext>
        </div>
    );
};

export default Board;
