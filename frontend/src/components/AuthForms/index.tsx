import React, { useState } from 'react';
import styles from './AuthForms.module.css'; // Assuming styling is done via CSS Modules

const AuthForms: React.FC = () => {
  const [isSignIn, setIsSignIn] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [softwareBackground, setSoftwareBackground] = useState('');
  const [hardwareBackground, setHardwareBackground] = useState('');
  const [educationLevel, setEducationLevel] = useState('');
  const [programmingExperience, setProgrammingExperience] = useState('');
  const [roboticsBackground, setRoboticsBackground] = useState('');

  const authUrl = process.env.REACT_APP_AUTH_URL || 'http://localhost:3001';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const endpoint = isSignIn ? '/api/auth/sign-in' : '/api/auth/sign-up';
    const body: any = { email, password };

    if (!isSignIn) {
      body.name = name;
      body.softwareBackground = softwareBackground;
      body.hardwareBackground = hardwareBackground;
      body.educationLevel = educationLevel;
      body.programmingExperience = programmingExperience;
      body.roboticsBackground = roboticsBackground;
    }

    try {
      const response = await fetch(`${authUrl}${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
        credentials: 'include', // Important for sending cookies
      });

      if (response.ok) {
        // Handle successful sign-in/sign-up
        window.location.href = '/profile'; // Redirect to profile or home
      } else {
        const errorData = await response.json();
        alert(`Authentication failed: ${errorData.message || response.statusText}`);
      }
    } catch (error) {
      console.error('Authentication request failed:', error);
      alert('An error occurred during authentication.');
    }
  };

  return (
    <div className={styles.authContainer}>
      <div className={styles.tabSwitcher}>
        <button
          className={`${styles.tabButton} ${isSignIn ? styles.active : ''}`}
          onClick={() => setIsSignIn(true)}
        >
          Sign In
        </button>
        <button
          className={`${styles.tabButton} ${!isSignIn ? styles.active : ''}`}
          onClick={() => setIsSignIn(false)}
        >
          Sign Up
        </button>
      </div>

      <form onSubmit={handleSubmit} className={styles.authForm}>
        <h2>{isSignIn ? 'Sign In' : 'Sign Up'}</h2>
        {!isSignIn && (
          <div className={styles.formGroup}>
            <label htmlFor="name">Name:</label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
        )}
        <div className={styles.formGroup}>
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className={styles.formGroup}>
          <label htmlFor="password">Password:</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        {!isSignIn && (
          <>
            <h3>Tell us about yourself (optional)</h3>
            <div className={styles.formGroup}>
              <label htmlFor="softwareBackground">Software Background:</label>
              <textarea
                id="softwareBackground"
                value={softwareBackground}
                onChange={(e) => setSoftwareBackground(e.target.value)}
                rows={3}
              ></textarea>
            </div>
            <div className={styles.formGroup}>
              <label htmlFor="hardwareBackground">Hardware Background:</label>
              <textarea
                id="hardwareBackground"
                value={hardwareBackground}
                onChange={(e) => setHardwareBackground(e.target.value)}
                rows={3}
              ></textarea>
            </div>
            <div className={styles.formGroup}>
              <label htmlFor="educationLevel">Education Level:</label>
              <select
                id="educationLevel"
                value={educationLevel}
                onChange={(e) => setEducationLevel(e.target.value)}
              >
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
              <select
                id="programmingExperience"
                value={programmingExperience}
                onChange={(e) => setProgrammingExperience(e.target.value)}
              >
                <option value="">Select...</option>
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
                <option value="Expert">Expert</option>
              </select>
            </div>
            <div className={styles.formGroup}>
              <label htmlFor="roboticsBackground">Robotics Background:</label>
              <textarea
                id="roboticsBackground"
                value={roboticsBackground}
                onChange={(e) => setRoboticsBackground(e.target.value)}
                rows={3}
              ></textarea>
            </div>
          </>
        )}
        <button type="submit" className={styles.submitButton}>
          {isSignIn ? 'Sign In' : 'Sign Up'}
        </button>
      </form>
    </div>
  );
};

export default AuthForms;
