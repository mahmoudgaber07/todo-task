import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "../api/axiosInstance";
import type { Task, CreateTaskPayload } from "../types/taskTypes";

const fetchTasks = async (): Promise<Task[]> => {
  const { data } = await axiosInstance.get("/tasks");
  return data;
};

export const useTasks = () => {
  return useQuery<Task[]>({
    queryKey: ["tasks"],
    queryFn: fetchTasks
  });
};

export const useCreateTask = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (payload: CreateTaskPayload) => {
      const id = Date.now(); 
      const task = { id, ...payload, createdAt: id };
      return axiosInstance.post("/tasks", task);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["tasks"] }),
  });
};

export const useUpdateTask = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, changes }: { id: number; changes: Partial<Task> }) =>
      axiosInstance.patch(`/tasks/${id}`, changes),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["tasks"] })
  });
};

export const useDeleteTask = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => axiosInstance.delete(`/tasks/${id}`),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["tasks"] })
  });
};
