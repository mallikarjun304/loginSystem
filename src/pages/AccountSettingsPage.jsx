import Layout from "../components/Layout";
import ProfileAvatar from "../components/ProfileAvatar";

export default function AccountSettingsPage({ profile }) {
  return (
    <Layout padded={false}>
      <div className="account-screen">
        <header className="account-screen__header">
          <h1 className="account-screen__title">Account Settings</h1>
        </header>

        <section className="account-screen__content">
          <div className="account-screen__profile-row">
            <ProfileAvatar />
            <div className="account-screen__meta">
              <h2 className="account-screen__name">
                {profile.fullName || "Marry Doe"}
              </h2>
              <p className="account-screen__email">
                {profile.email || "Marry@Gmail.Com"}
              </p>
            </div>
          </div>

          <p className="account-screen__description">
            Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor
            Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
          </p>

          <div className="account-screen__divider" />
        </section>
      </div>
    </Layout>
  );
}
