import "./Overview.css";

const Overview = () => {
  const userString = localStorage.getItem("user");
  const user = userString ? JSON.parse(userString) : null;

  return (
    <div className="overview">
      <h1 className="overview__title">
        Welcome back{user ? `, ${user.name.split(" ")[0]}` : ""} 👋
      </h1>
      <p className="overview__subtitle">Here's what's happening today.</p>
    </div>
  );
};

export default Overview;