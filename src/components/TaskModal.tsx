import React, { useState, useEffect } from "react";
import { Modal, Button, Form } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../redux/store";
import { closeModal } from "../redux/taskSlice";
import { useCreateTask, useUpdateTask } from "../hooks/useTask";
import type { TaskStatus } from "../types/taskTypes";

const TaskModal: React.FC = () => {
    const dispatch = useDispatch();
    const { modalOpen, editingTask } = useSelector((s: RootState) => s.task);

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [status, setStatus] = useState<TaskStatus>("backlog");

    const { mutate: createTask } = useCreateTask();
    const { mutate: updateTask } = useUpdateTask();

    useEffect(() => {
        if (editingTask) {
            setTitle(editingTask.title);
            setDescription(editingTask.description);
            setStatus(editingTask.status);
        } else {
            setTitle("");
            setDescription("");
            setStatus("backlog");
        }
    }, [editingTask]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (editingTask) {
            updateTask({
                id: editingTask.id,
                changes: { title, description, status }
            });
        } else {
            createTask({ title, description, status });
        }
        dispatch(closeModal());
    };

    return (
        <Modal show={modalOpen} onHide={() => dispatch(closeModal())}>
            <Form onSubmit={handleSubmit}>
                <Modal.Header closeButton>
                    <Modal.Title>{editingTask ? "Edit Task" : "Create Task"}</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form.Group className="mb-2">
                        <Form.Label>Title</Form.Label>
                        <Form.Control
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            required
                        />
                    </Form.Group>
                    <Form.Group className="mb-2">
                        <Form.Label>Description</Form.Label>
                        <Form.Control
                            as="textarea"
                            rows={3}
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                        />
                    </Form.Group>
                    <Form.Group className="mb-2">
                        <Form.Label>Status</Form.Label>
                        <Form.Select
                            value={status}
                            onChange={(e) => setStatus(e.target.value as TaskStatus)}
                        >
                            <option value="backlog">Backlog</option>
                            <option value="inprogress">In Progress</option>
                            <option value="review">Review</option>
                            <option value="done">Done</option>
                        </Form.Select>
                    </Form.Group>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => dispatch(closeModal())}>
                        Cancel
                    </Button>
                    <Button type="submit" variant="primary">
                        {editingTask ? "Update" : "Create"}
                    </Button>
                </Modal.Footer>
            </Form>
        </Modal>
    );
};

export default TaskModal;
