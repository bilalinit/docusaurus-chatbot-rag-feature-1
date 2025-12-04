import React from 'react';
import Layout from '@theme/Layout';
import AuthForms from '../components/AuthForms';

function AuthPage() {
  return (
    <Layout
      title="Authentication"
      description="Sign In or Sign Up to access personalized features."
    >
      <main>
        <AuthForms />
      </main>
    </Layout>
  );
}

export default AuthPage;
