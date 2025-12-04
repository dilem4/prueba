import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import type { Note } from "@shared/schema";

export function useNotes() {
  const { data: notes = [], isLoading } = useQuery<Note[]>({
    queryKey: ["/api/notes"],
  });

  return {
    notes,
    isLoading,
  };
}

export function useProjectNote(projectSlug: string) {
  const { data: note, isLoading } = useQuery<Note | null>({
    queryKey: ["/api/notes", projectSlug],
  });

  const saveNote = useMutation({
    mutationFn: async (content: string) => {
      return apiRequest("POST", "/api/notes", { projectSlug, content });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/notes"] });
      queryClient.invalidateQueries({ queryKey: ["/api/notes", projectSlug] });
    },
  });

  const deleteNote = useMutation({
    mutationFn: async () => {
      return apiRequest("DELETE", `/api/notes/${projectSlug}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/notes"] });
      queryClient.invalidateQueries({ queryKey: ["/api/notes", projectSlug] });
    },
  });

  return {
    note,
    isLoading,
    saveNote: saveNote.mutate,
    deleteNote: deleteNote.mutate,
    isPending: saveNote.isPending || deleteNote.isPending,
  };
}
