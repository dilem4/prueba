import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

interface InstagramTemplate {
  type: "educativo" | "testimonial" | "directo";
  title: string;
  content: string;
}

interface GenerateParams {
  projectTitle: string;
  projectSubtitle?: string;
  projectDescription: string;
  category?: string;
  tags?: string[];
  benefits?: string[];
  stats?: Record<string, unknown>;
}

export function useInstagramTemplates() {
  const [templates, setTemplates] = useState<InstagramTemplate[]>([]);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const generateMutation = useMutation({
    mutationFn: async (params: GenerateParams) => {
      const response = await apiRequest("POST", "/api/generate-instagram", params);
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Failed to generate templates");
      }
      return response.json();
    },
    onMutate: () => {
      // Clear previous templates and errors when starting new generation
      setTemplates([]);
      setErrorMessage(null);
    },
    onSuccess: (data) => {
      if (data.templates && Array.isArray(data.templates)) {
        setTemplates(data.templates);
      } else {
        setErrorMessage("No templates received from the AI service");
      }
    },
    onError: (error: Error) => {
      setErrorMessage(error.message || "An unexpected error occurred");
    },
  });

  const generateTemplates = (params: GenerateParams) => {
    generateMutation.mutate(params);
  };

  const copyToClipboard = async (content: string): Promise<boolean> => {
    // Try modern clipboard API first
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(content);
        return true;
      } catch (err) {
        console.warn("Clipboard API failed, trying fallback:", err);
      }
    }
    
    // Fallback for older browsers or non-secure contexts
    try {
      const textArea = document.createElement("textarea");
      textArea.value = content;
      textArea.style.position = "fixed";
      textArea.style.left = "-999999px";
      textArea.style.top = "-999999px";
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      const successful = document.execCommand("copy");
      document.body.removeChild(textArea);
      return successful;
    } catch (err) {
      console.error("Fallback copy failed:", err);
      return false;
    }
  };

  const clearError = () => setErrorMessage(null);

  return {
    templates,
    generateTemplates,
    copyToClipboard,
    isGenerating: generateMutation.isPending,
    error: errorMessage,
    clearError,
  };
}
