import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import type { Favorite } from "@shared/schema";

export function useFavorites() {
  const { data: favorites = [], isLoading } = useQuery<Favorite[]>({
    queryKey: ["/api/favorites"],
  });

  const favoriteProjectSlugs = favorites.map((f) => f.projectSlug);

  const addFavorite = useMutation({
    mutationFn: async (projectSlug: string) => {
      return apiRequest("POST", "/api/favorites", { projectSlug });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/favorites"] });
    },
  });

  const removeFavorite = useMutation({
    mutationFn: async (projectSlug: string) => {
      return apiRequest("DELETE", `/api/favorites/${projectSlug}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/favorites"] });
    },
  });

  const toggleFavorite = (projectSlug: string) => {
    if (favoriteProjectSlugs.includes(projectSlug)) {
      removeFavorite.mutate(projectSlug);
    } else {
      addFavorite.mutate(projectSlug);
    }
  };

  const isFavorite = (projectSlug: string) => {
    return favoriteProjectSlugs.includes(projectSlug);
  };

  return {
    favorites,
    isLoading,
    toggleFavorite,
    isFavorite,
    isPending: addFavorite.isPending || removeFavorite.isPending,
  };
}
