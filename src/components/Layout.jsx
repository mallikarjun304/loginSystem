import { useLocation } from "react-router-dom";

const contentByRoute = {
  "/": "layout-body--bottom",
  "/login": "layout-body--top",
  "/signup": "layout-body--top",
  "/account": "layout-body--top",
};

export default function Layout({ children, padded = true }) {
  const { pathname } = useLocation();
  const alignment = contentByRoute[pathname] || "layout-body--top";
  const paddingClass = padded ? "layout-body--padded" : "";

  return (
    <main className="app-shell">
      <section className="phone-frame">
        <div className={`layout-body ${alignment} ${paddingClass}`.trim()}>
          {children}
        </div>
      </section>
    </main>
  );
}
