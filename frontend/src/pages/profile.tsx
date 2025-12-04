import React, { useEffect, useState } from 'react';
import Layout from '@theme/Layout';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import styles from './profile.module.css'; // Assuming styling is done via CSS Modules

interface UserProfile {
  id: string;
  email: string;
  name: string;
  softwareBackground?: string;
  hardwareBackground?: string;
  educationLevel?: string;
  programmingExperience?: string;
  roboticsBackground?: string;
}

const ProfilePage: React.FC = () => {
  const { siteConfig } = useDocusaurusContext();
  const authUrl = process.env.REACT_APP_AUTH_URL || 'http://localhost:3001';
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<Partial<UserProfile>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchUserProfile();
  }, []);

  const fetchUserProfile = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${authUrl}/api/user/me`, {
        credentials: 'include',
      });
      if (response.ok) {
        const userData = await response.json();
        setUser(userData);
        setFormData(userData); // Initialize form with current user data
      } else {
        const errorData = await response.json();
        setError(`Failed to fetch profile: ${errorData.message || response.statusText}`);
      }
    } catch (err) {
      setError('An error occurred while fetching user profile.');
      console.error('Fetch user profile error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    try {
      const response = await fetch(`${authUrl}/api/auth/sign-out`, {
        method: 'POST',
        credentials: 'include',
      });
      if (response.ok) {
        window.location.href = '/auth'; // Redirect to auth page after sign out
      } else {
        const errorData = await response.json();
        alert(`Sign out failed: ${errorData.message || response.statusText}`);
      }
    } catch (err) {
      console.error('Sign out error:', err);
      alert('An error occurred during sign out.');
    }
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      const response = await fetch(`${authUrl}/api/user/update`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
        credentials: 'include',
      });

      if (response.ok) {
        const updatedUser = await response.json();
        setUser((prev) => ({ ...prev, ...formData })); // Update local state with form data
        setIsEditing(false);
        alert('Profile updated successfully!');
      } else {
        const errorData = await response.json();
        setError(`Failed to update profile: ${errorData.message || response.statusText}`);
      }
    } catch (err) {
      setError('An error occurred while updating user profile.');
      console.error('Update user profile error:', err);
    }
  };

  if (loading) {
    return (
      <Layout title="Profile" description="User profile page">
        <main className={styles.profileContainer}>
          <p>Loading profile...</p>
        </main>
      </Layout>
    );
  }

  if (error) {
    return (
      <Layout title="Profile" description="User profile page">
        <main className={styles.profileContainer}>
          <p className={styles.errorMessage}>{error}</p>
          <button onClick={fetchUserProfile}>Retry</button>
        </main>
      </Layout>
    );
  }

  if (!user) {
    return (
      <Layout title="Profile" description="User profile page">
        <main className={styles.profileContainer}>
          <p>You need to be logged in to view this page.</p>
          <a href="/auth">Go to Login</a>
        </main>
      </Layout>
    );
  }

  return (
    <Layout title="Profile" description="User profile page">
      <main className={styles.profileContainer}>
        <div className={styles.profileCard}>
          <h2>User Profile</h2>
          {isEditing ? (
            <form onSubmit={handleUpdateProfile} className={styles.profileForm}>
              <div className={styles.formGroup}>
                <label htmlFor="name">Name:</label>
                <input type="text" id="name" value={formData.name || ''} onChange={handleFormChange} />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="email">Email:</label>
                <input type="email" id="email" value={formData.email || ''} disabled /> {/* Email usually not editable */}
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="softwareBackground">Software Background:</label>
                <textarea id="softwareBackground" value={formData.softwareBackground || ''} onChange={handleFormChange} rows={3}></textarea>
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="hardwareBackground">Hardware Background:</label>
                <textarea id="hardwareBackground" value={formData.hardwareBackground || ''} onChange={handleFormChange} rows={3}></textarea>
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="educationLevel">Education Level:</label>
                <select id="educationLevel" value={formData.educationLevel || ''} onChange={handleFormChange}>
                  <option value="">Select...</option>
                  <option value="High School">High School</option>
                  <option value="Bachelor's">Bachelor's</option>
                  <option value="Master's">Master's</option>
                  <option value="PhD">PhD</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="programmingExperience">Programming Experience:</label>
                <select id="programmingExperience" value={formData.programmingExperience || ''} onChange={handleFormChange}>
                  <option value="">Select...</option>
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                  <option value="Expert">Expert</option>
                </select>
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="roboticsBackground">Robotics Background:</label>
                <textarea id="roboticsBackground" value={formData.roboticsBackground || ''} onChange={handleFormChange} rows={3}></textarea>
              </div>
              <div className={styles.profileActions}>
                <button type="submit" className={styles.saveButton}>Save Changes</button>
                <button type="button" className={styles.cancelButton} onClick={() => { setIsEditing(false); setFormData(user); }}>Cancel</button>
              </div>
            </form>
          ) : (
            <div className={styles.profileDetails}>
              <p><strong>Name:</strong> {user.name}</p>
              <p><strong>Email:</strong> {user.email}</p>
              <p><strong>Software Background:</strong> {user.softwareBackground || 'N/A'}</p>
              <p><strong>Hardware Background:</strong> {user.hardwareBackground || 'N/A'}</p>
              <p><strong>Education Level:</strong> {user.educationLevel || 'N/A'}</p>
              <p><strong>Programming Experience:</strong> {user.programmingExperience || 'N/A'}</p>
              <p><strong>Robotics Background:</strong> {user.roboticsBackground || 'N/A'}</p>
              <div className={styles.profileActions}>
                <button className={styles.editButton} onClick={() => setIsEditing(true)}>Edit Profile</button>
                <button className={styles.signOutButton} onClick={handleSignOut}>Sign Out</button>
              </div>
            </div>
          )}
        </div>
      </main>
    </Layout>
  );
};

export default ProfilePage;
