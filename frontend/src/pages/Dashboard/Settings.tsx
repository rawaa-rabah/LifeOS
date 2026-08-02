import { useState, useEffect, useRef } from "react";
import { User, Lock, Bell, Save } from "lucide-react";
import * as userService from "../../services/userService";
import "./Settings.css";

type Tab = "profile" | "password" | "notifications";

const Settings = () => {
  const [activeTab, setActiveTab] = useState<Tab>("profile");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [savedMessage, setSavedMessage] = useState(false);

  const [profile, setProfile] = useState({
    name: "",
    email: "",
    bio: "",
  });

  const [passwords, setPasswords] = useState({
    current: "",
    newPassword: "",
    confirm: "",
  });

  const [notifications, setNotifications] = useState({
    taskReminders: true,
    weeklySummary: true,
    aiSuggestions: false,
  });

  const [avatarUrl, setAvatarUrl] = useState("");
  const [isUploadingAvatar, setIsUploadingAvatar] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const data = await userService.getMe();
        setProfile({ name: data.name, email: data.email, bio: data.bio || "" });
        setNotifications(data.notifications);
        setAvatarUrl(data.avatarUrl || "");
      } catch (error) {
        console.error("Failed to fetch profile:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchUser();
  }, []);

  const showSavedMessage = () => {
    setSavedMessage(true);
    setTimeout(() => setSavedMessage(false), 2500);
  };

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleAvatarChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploadingAvatar(true);
    try {
      const newAvatarUrl = await userService.updateAvatar(file);
      setAvatarUrl(newAvatarUrl);
    } catch (error) {
      console.error("Failed to upload avatar:", error);
    } finally {
      setIsUploadingAvatar(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setIsSaving(true);

    try {
      if (activeTab === "profile") {
        const updated = await userService.updateProfile(
          profile.name,
          profile.email,
          profile.bio
        );
        setProfile({ name: updated.name, email: updated.email, bio: updated.bio || "" });
        const stored = localStorage.getItem("user");
        if (stored) {
          const parsed = JSON.parse(stored);
          localStorage.setItem(
            "user",
            JSON.stringify({ ...parsed, name: updated.name, email: updated.email })
          );
        }
      } else if (activeTab === "password") {
        if (passwords.newPassword !== passwords.confirm) {
          setErrorMsg("New passwords do not match");
          setIsSaving(false);
          return;
        }
        await userService.updatePassword(passwords.current, passwords.newPassword);
        setPasswords({ current: "", newPassword: "", confirm: "" });
      } else if (activeTab === "notifications") {
        const updated = await userService.updateNotifications(notifications);
        setNotifications(updated);
      }

      showSavedMessage();
    } catch (error: any) {
      const message = error.response?.data?.message || "Something went wrong";
      setErrorMsg(message);
    } finally {
      setIsSaving(false);
    }
  };

  const toggleNotification = (key: keyof typeof notifications) => {
    setNotifications({ ...notifications, [key]: !notifications[key] });
  };

  if (isLoading) {
    return (
      <div className="settings">
        <p>Loading settings...</p>
      </div>
    );
  }

  return (
    <div className="settings">
      <div className="settings__header">
        <h1>Settings</h1>
        <p>Manage your account and preferences</p>
      </div>

      <div className="settings__layout">
        {/* Tabs */}
        <div className="settings__tabs">
          <button
            className={`settings__tab ${activeTab === "profile" ? "settings__tab--active" : ""}`}
            onClick={() => {
              setActiveTab("profile");
              setErrorMsg("");
            }}
          >
            <User size={17} />
            Profile
          </button>
          <button
            className={`settings__tab ${activeTab === "password" ? "settings__tab--active" : ""}`}
            onClick={() => {
              setActiveTab("password");
              setErrorMsg("");
            }}
          >
            <Lock size={17} />
            Password
          </button>
          <button
            className={`settings__tab ${activeTab === "notifications" ? "settings__tab--active" : ""}`}
            onClick={() => {
              setActiveTab("notifications");
              setErrorMsg("");
            }}
          >
            <Bell size={17} />
            Notifications
          </button>
        </div>

        {/* Content */}
        <div className="settings__content">
          <form onSubmit={handleSave}>
            {activeTab === "profile" && (
              <>
                <h2>Profile Information</h2>
                <p className="settings__desc">Update your personal details.</p>

                <div className="settings__avatar-row">
                  <div className="settings__avatar">
                    {avatarUrl ? (
                      <img src={avatarUrl} alt="Avatar" className="settings__avatar-img" />
                    ) : (
                      profile.name.charAt(0).toUpperCase()
                    )}
                  </div>

                  <input
                    type="file"
                    ref={fileInputRef}
                    accept="image/*"
                    onChange={handleAvatarChange}
                    style={{ display: "none" }}
                  />

                  <button
                    type="button"
                    className="settings__avatar-btn"
                    onClick={handleAvatarClick}
                    disabled={isUploadingAvatar}
                  >
                    {isUploadingAvatar ? "Uploading..." : "Change Photo"}
                  </button>
                </div>

                <div className="form-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    value={profile.name}
                    onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    value={profile.email}
                    onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label>Bio (optional)</label>
                  <textarea
                    rows={3}
                    placeholder="Tell us a bit about yourself..."
                    value={profile.bio}
                    onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                  />
                </div>
              </>
            )}

            {activeTab === "password" && (
              <>
                <h2>Change Password</h2>
                <p className="settings__desc">
                  Make sure your new password is strong and unique.
                </p>

                <div className="form-group">
                  <label>Current Password</label>
                  <input
                    type="password"
                    value={passwords.current}
                    onChange={(e) =>
                      setPasswords({ ...passwords, current: e.target.value })
                    }
                  />
                </div>

                <div className="form-group">
                  <label>New Password</label>
                  <input
                    type="password"
                    value={passwords.newPassword}
                    onChange={(e) =>
                      setPasswords({ ...passwords, newPassword: e.target.value })
                    }
                  />
                </div>

                <div className="form-group">
                  <label>Confirm New Password</label>
                  <input
                    type="password"
                    value={passwords.confirm}
                    onChange={(e) =>
                      setPasswords({ ...passwords, confirm: e.target.value })
                    }
                  />
                </div>
              </>
            )}

            {activeTab === "notifications" && (
              <>
                <h2>Notification Preferences</h2>
                <p className="settings__desc">Choose what you want to be notified about.</p>

                <div className="toggle-row">
                  <div>
                    <p className="toggle-row__title">Task Reminders</p>
                    <p className="toggle-row__desc">Get notified before a task is due</p>
                  </div>
                  <button
                    type="button"
                    className={`toggle-switch ${
                      notifications.taskReminders ? "toggle-switch--on" : ""
                    }`}
                    onClick={() => toggleNotification("taskReminders")}
                  >
                    <span />
                  </button>
                </div>

                <div className="toggle-row">
                  <div>
                    <p className="toggle-row__title">Weekly Summary</p>
                    <p className="toggle-row__desc">A recap of your productivity every Sunday</p>
                  </div>
                  <button
                    type="button"
                    className={`toggle-switch ${
                      notifications.weeklySummary ? "toggle-switch--on" : ""
                    }`}
                    onClick={() => toggleNotification("weeklySummary")}
                  >
                    <span />
                  </button>
                </div>

                <div className="toggle-row">
                  <div>
                    <p className="toggle-row__title">AI Suggestions</p>
                    <p className="toggle-row__desc">Let AI suggest tasks based on your habits</p>
                  </div>
                  <button
                    type="button"
                    className={`toggle-switch ${
                      notifications.aiSuggestions ? "toggle-switch--on" : ""
                    }`}
                    onClick={() => toggleNotification("aiSuggestions")}
                  >
                    <span />
                  </button>
                </div>
              </>
            )}

            {errorMsg && <p className="settings__error-msg">{errorMsg}</p>}

            <button type="submit" className="settings__save-btn" disabled={isSaving}>
              <Save size={17} />
              {isSaving ? "Saving..." : "Save Changes"}
            </button>

            {savedMessage && (
              <p className="settings__saved-msg">✅ Changes saved successfully</p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default Settings;