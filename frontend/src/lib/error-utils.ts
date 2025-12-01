import { AxiosError } from "axios";

export const getErrorMessage = (error: unknown): string | null => {
  if (error instanceof AxiosError) {
    return (
      error.response?.data?.message ||
      error.message ||
      "An error occurred. Please try again."
    );
  }
  if (error instanceof Error) {
    return error.message;
  }
  return "An error occurred. Please try again.";
};
