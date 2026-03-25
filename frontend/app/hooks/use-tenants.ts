import api from "~/lib/axios";
import { useQuery } from "@tanstack/react-query";

export const useTenants = (
  search: string,
  plan: string,
  isActive: string,
  offset: number,
) => {
  const is_active = isActive === "all" ? undefined : isActive === "active";

  return useQuery({
    queryKey: ["tenants", search, plan, isActive, offset],
    queryFn: async () => {
      const { data } = await api.get("tenants/", {
        params: {
          search,
          offset,
          limit: 10,
          plan: plan !== "all" ? plan : undefined,
          is_active,
        },
      });

      return data;
    },
    placeholderData: (previousData) => previousData,
  });
};
