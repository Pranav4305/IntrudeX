'use client';
import { motion } from 'framer-motion';
import GlassCard from '@/components/GlassCard';
import { ShieldAlert, Database, Code, RefreshCcw, ServerCrash, Share2 } from 'lucide-react';

export default function PathwayPage() {
  const topics = [
    {
      id: 'sqli',
      title: 'SQL Injection',
      description: 'Learn how to detect and exploit SQL injection vulnerabilities to manipulate database queries.',
      icon: Database,
      colorMode: 'cyan',
    },
    {
      id: 'xss',
      title: 'Cross-Site Scripting',
      description: 'Master XSS to execute malicious scripts in the browsers of other users.',
      icon: Code,
      colorMode: 'purple',
    },
    {
      id: 'csrf',
      title: 'Cross-Site Request Forgery',
      description: 'Understand how attackers induce users to perform actions they do not intend to.',
      icon: RefreshCcw,
      colorMode: 'cyan',
    },
    {
      id: 'ssrf',
      title: 'Server-Side Request Forgery',
      description: 'Exploit SSRF to interact with internal systems behind the firewall.',
      icon: ServerCrash,
      colorMode: 'purple',
    },
    {
      id: 'cors',
      title: 'CORS Misconfigurations',
      description: 'Learn how improper CORS setup can leak sensitive data across origins.',
      icon: Share2,
      colorMode: 'cyan',
    },
    {
      id: 'auth',
      title: 'Authentication Vulnerabilities',
      description: 'Bypass broken authentication mechanisms to gain unauthorized access.',
      icon: ShieldAlert,
      colorMode: 'purple',
    }
  ];

  return (
    <div className="container" style={{ paddingBottom: '4rem' }}>
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={{ textAlign: 'center', marginBottom: '4rem' }}
      >
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Learning <span className="text-gradient">Pathways</span></h1>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
          Select a vulnerability class below to start learning. Each pathway contains theoretical concepts and step-by-step solutions for respective PortSwigger labs.
        </p>
      </motion.div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 320px), 1fr))', gap: '2rem' }}>
        {topics.map((topic, index) => (
          <motion.div
            key={topic.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <GlassCard 
              title={topic.title}
              description={topic.description}
              icon={topic.icon}
              link={`/learning/${topic.id}`}
              colorMode={topic.colorMode}
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
