import React, { useEffect, useState } from "react";
import axios from "axios";
import "../css/Profil.css";

const Profil = () => {
  const [user, setUser] = useState({ username: "", email: "", id: null });
  const [loading, setLoading] = useState(true);
  const [editEmail, setEditEmail] = useState(false);
  const [emailValue, setEmailValue] = useState("");
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [passwords, setPasswords] = useState({ currentPassword: "", newPassword: "" });
  const [message, setMessage] = useState(null);

  useEffect(() => {
    document.body.classList.add("Profil");
    return () => document.body.classList.remove("Profil");
  }, []);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      setLoading(false);
      setMessage("No token found — please login first.");
      return;
    }

    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      const username = payload.username || localStorage.getItem("username") || "";
      const email = payload.email || localStorage.getItem("email") || "";
      const id = payload.sub || null;
      const createdAt = payload.createdAt ? new Date(payload.createdAt) : payload.iat ? new Date(payload.iat * 1000) : null;

      setUser({ username, email, id, createdAt });
      setEmailValue(email);
      setLoading(false);
    } catch (err) {
      console.error("Failed to decode token", err);
      setMessage("Failed to read user info from token.\nIf you are logged in but still see this, the backend may not include user info in the token.");
      setLoading(false);
    }
  }, []);

  const saveEmail = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      setMessage("No token found — cannot update email.");
      return;
    }

    try {
      // Attempt to call backend update endpoint (may not exist on your backend)
      const res = await axios.put(
        "http://localhost:3000/auth/update-email",
        { email: emailValue },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      // If backend returns updated user/email, reflect locally
      if (res.data && res.data.email) {
        setUser((u) => ({ ...u, email: res.data.email }));
        localStorage.setItem("email", res.data.email);
      } else {
        // best-effort: update UI from input
        setUser((u) => ({ ...u, email: emailValue }));
        localStorage.setItem("email", emailValue);
      }

      setEditEmail(false);
      setMessage("Email mis à jour avec succès.");
    } catch (err) {
      console.error(err);
      setMessage(
        "Erreur lors de la mise à jour. Le backend ne fournit peut-être pas d'endpoint pour mettre à jour l'email.\nVoir la console pour plus de détails."
      );
    }
  };

  const changePassword = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      setMessage("No token found — cannot change password.");
      return;
    }

    if (!passwords.newPassword) {
      setMessage("Veuillez entrer un nouveau mot de passe.");
      return;
    }

    try {
      // Attempt to call backend password change endpoint (may not exist)
      await axios.put(
        "http://localhost:3000/auth/update-password",
        { currentPassword: passwords.currentPassword, newPassword: passwords.newPassword },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setShowPasswordForm(false);
      setPasswords({ currentPassword: "", newPassword: "" });
      setMessage("Mot de passe changé avec succès (si l'endpoint existe). Si non, ajoutez un endpoint backend pour activer.");
    } catch (err) {
      console.error(err);
      setMessage(
        "Erreur lors du changement de mot de passe. Le backend ne fournit peut-être pas d'endpoint de mise à jour du mot de passe."
      );
    }
  };

  if (loading) return <div className="profile-page">Chargement...</div>;

  return (
    <div className="profile-page">
      <div className="profile-card">
        <h2>Mon Profil</h2>

        {message && <div className="profile-message">{message}</div>}

        <div className="profile-row">
          <div className="label">Nom d'utilisateur</div>
          <div className="value">{user.username || "-"}</div>
        </div>

        <div className="profile-row">
          <div className="label">Email</div>
          <div className="value">
            {!editEmail ? (
              <>
                <span>{user.email || "-"}</span>
                <button className="small" onClick={() => setEditEmail(true)}>
                  Modifier
                </button>
              </>
            ) : (
              <>
                <input value={emailValue} onChange={(e) => setEmailValue(e.target.value)} />
                <button className="small" onClick={saveEmail}>
                  Enregistrer
                </button>
                <button className="small ghost" onClick={() => { setEditEmail(false); setEmailValue(user.email); }}>
                  Annuler
                </button>
              </>
            )}
          </div>
        </div>

        <div className="profile-row">
          <div className="label">Date de création</div>
          <div className="value">{user.createdAt ? new Date(user.createdAt).toLocaleString() : "Non disponible"}</div>
        </div>

        <div className="profile-actions">
          {!showPasswordForm ? (
            <button onClick={() => setShowPasswordForm(true)} className="primary">
              Changer le mot de passe
            </button>
          ) : (
            <div className="password-form">
              <input
                type="password"
                placeholder="Mot de passe actuel"
                value={passwords.currentPassword}
                onChange={(e) => setPasswords({ ...passwords, currentPassword: e.target.value })}
              />
              <input
                type="password"
                placeholder="Nouveau mot de passe"
                value={passwords.newPassword}
                onChange={(e) => setPasswords({ ...passwords, newPassword: e.target.value })}
              />
              <div style={{ display: 'flex', gap: '8px' }}>
                <button className="primary" onClick={changePassword}>Enregistrer</button>
                <button className="ghost" onClick={() => setShowPasswordForm(false)}>Annuler</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profil;