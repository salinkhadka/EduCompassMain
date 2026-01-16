import { useQuery } from "@tanstack/react-query";
import { getUniversityByIdService } from "../services/universityService";

export const useUniversitiesByIds = (ids = []) =>
  useQuery({
    queryKey: ["universities-by-ids", ids],
    queryFn: async () => {
      const results = await Promise.all(
        ids.map((id) => getUniversityByIdService(id))
      );

      // backend returns { success, data }
      return results.map((res) => res.data);
    },
    enabled: ids.length > 0,
    staleTime: 1000 * 60 * 5, // cache for 5 minutes
  });
