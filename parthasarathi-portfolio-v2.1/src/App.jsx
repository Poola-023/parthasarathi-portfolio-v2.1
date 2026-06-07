import { useEffect, useState } from "react";
import Layout from "./components/Layout";
import { navigation } from "./data/portfolioData";
import Home from "./pages/Home";
import About from "./pages/About";
import Skills from "./pages/Skills";
import CurrentCompany from "./pages/CurrentCompany";
import Experience from "./pages/Experience";
import GitHubProjects from "./pages/GitHubProjects";
import Education from "./pages/Education";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

const pageMap = {
  "/": Home,
  "/about": About,
  "/skills": Skills,
  "/current-company": CurrentCompany,
  "/experience": Experience,
  "/github-projects": GitHubProjects,
  "/education": Education,
  "/contact": Contact,
};

function normalizePath(pathname) {
  if (!pathname || pathname === "") return "/";
  return pathname.endsWith("/") && pathname !== "/" ? pathname.slice(0, -1) : pathname;
}

function App() {
  const [path, setPath] = useState(() => normalizePath(window.location.pathname));

  useEffect(() => {
    const handlePopState = () => setPath(normalizePath(window.location.pathname));
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const navigate = (nextPath) => {
    if (nextPath !== path) {
      window.history.pushState({}, "", nextPath);
      setPath(nextPath);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const Page = pageMap[path] || NotFound;
  const currentRoute = navigation.find((item) => item.path === path) || { path, label: "Portfolio" };

  return (
    <Layout currentRoute={currentRoute} path={path} navigate={navigate}>
      <Page navigate={navigate} />
    </Layout>
  );
}

export default App;
