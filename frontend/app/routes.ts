import {
  type RouteConfig,
  index,
  layout,
  route,
} from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("register", "routes/register.tsx"),
  layout("./layout/dashboard.tsx", [
    route("dashboard", "routes/dashboard.tsx"),
    route("visitors", "routes/visitors.tsx"),
    route("organizations", "routes/organizations.tsx"),
  ]),
  // route("dashboard", "./layout/dashboard.tsx", [
  //   index("routes/dashboard.tsx"),
  //   route("visitors", "routes/visitors.tsx"),
  // ]),
] satisfies RouteConfig;
