import React from "react";
import { Droppable, Draggable } from "@hello-pangea/dnd";
import { Card, Button } from "react-bootstrap";

interface Task {
  id: number;
  title: string;
  description?: string;
  status: string;
}

interface TaskColumnProps {
  title: string;
  columnId: string;
  tasks: Task[];
  onEdit: (task: Task) => void;
  onDelete: (id: number) => void;
}

export const TaskColumn: React.FC<TaskColumnProps> = ({
  title,
  columnId,
  tasks,
  onEdit,
  onDelete,
}) => {
  return (
    <div className="bg-light p-3 rounded shadow-sm">
      <h5 className="mb-3 text-capitalize">{title}</h5>

      <Droppable droppableId={columnId}>
        {(provided) => (
          <div ref={provided.innerRef} {...provided.droppableProps} className="min-vh-50">
            {tasks.map((task, index) => (
              <Draggable
                key={task.id.toString()}
                draggableId={task.id.toString()}
                index={index}
              >
                {(provided) => (
                  <Card
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                    className="mb-3 p-2 shadow-sm"
                  >
                    <Card.Body>
                      <Card.Title className="fs-6 fw-bold">{task.title}</Card.Title>
                      <Card.Text className="text-muted small">{task.description}</Card.Text>
                      <div className="d-flex justify-content-end gap-2">
                        <Button
                          size="sm"
                          variant="outline-primary"
                          onClick={() => onEdit(task)}
                        >
                          ✏️
                        </Button>
                        <Button
                          size="sm"
                          variant="outline-danger"
                          onClick={() => onDelete(task.id)}
                        >
                          🗑️
                        </Button>
                      </div>
                    </Card.Body>
                  </Card>
                )}
              </Draggable>
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </div>
  );
};
