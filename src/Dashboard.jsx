import React from 'react'
import { PieChart, Pie, Cell, Legend, Tooltip, ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid } from 'recharts'

function Dashboard({ idNumber }) {
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false)
  const [activeMenu, setActiveMenu] = React.useState('dashboard')
  const [activeSettingsTab, setActiveSettingsTab] = React.useState('profile')
  const [activeUserTab, setActiveUserTab] = React.useState('profile')
  const [profile, setProfile] = React.useState({
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+1 (123) 456-7890'
  })
  const [units, setUnits] = React.useState('metric')
  const [dateTimeFormat, setDateTimeFormat] = React.useState('mdy_12')
  const [themePref, setThemePref] = React.useState('system')
  const handleLogout = () => {
    alert('Logged out')
  }
  // Sample data for the pie chart
  const pieData = [
    { name: 'Heart Rate', value: 72 },
    { name: 'Blood Pressure', value: 80 },
    { name: 'Temperature', value: 37 },
    { name: 'Oxygen Level', value: 98 },
  ]
  const COLORS = ['#22c55e', '#f59e42', '#38bdf8', '#0ea5e9']

  // Sample data for the line chart
  const lineData = [
    { name: 'Mon', HeartRate: 70 },
    { name: 'Tue', HeartRate: 72 },
    { name: 'Wed', HeartRate: 74 },
    { name: 'Thu', HeartRate: 71 },
    { name: 'Fri', HeartRate: 73 },
    { name: 'Sat', HeartRate: 75 },
    { name: 'Sun', HeartRate: 72 },
  ]

  // Sample user log data
  const userLogs = [
    {
      id: 1,
      username: idNumber,
      datetime: '2024-06-10 09:15:23',
      totalVitals: 4,
      vitals: {
        'Heart Rate': '72 bpm',
        'Blood Pressure': '120/80',
        'Temperature': '36.7°C',
        'Oxygen Level': '98%'
      }
    },
    {
      id: 2,
      username: idNumber,
      datetime: '2024-06-09 18:42:10',
      totalVitals: 4,
      vitals: {
        'Heart Rate': '74 bpm',
        'Blood Pressure': '122/82',
        'Temperature': '36.8°C',
        'Oxygen Level': '97%'
      }
    }
  ]

  // Calculate total vitals breakdown
  const totalVitalsBreakdown = {
    'Total Readings': userLogs.length,
    'Total Vital Signs': userLogs.reduce((sum, log) => sum + log.totalVitals, 0),
    'Average Heart Rate': Math.round(userLogs.reduce((sum, log) => sum + parseInt(log.vitals['Heart Rate']), 0) / userLogs.length),
    'Last Reading': userLogs[0]?.datetime || 'N/A'
  }


  return (
    <div style={{
      width: '100vw',
      height: '100vh',
      boxSizing: 'border-box',
      display: 'flex',
      overflowX: 'hidden',
      overflowY: 'auto',
      position: 'relative',
      zIndex: 1
    }}>
      {/* Sidebar Toggle (Hamburger) */}
      <button
        aria-label={isSidebarOpen ? 'Close sidebar' : 'Open sidebar'}
        onClick={() => setIsSidebarOpen(prev => !prev)}
        style={{
          position: 'fixed',
          top: 14,
          left: isSidebarOpen ? 262 : 14,
          width: 30,
          height: 30,
          borderRadius: 8,
          background: '#1f4a5a',
          border: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          boxShadow: '0 6px 14px rgba(0,0,0,0.25)',
          zIndex: 30,
          transition: 'left 0.25s ease'
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ width: 28, height: 6, borderRadius: 6, background: '#fff' }}></div>
          <div style={{ width: 28, height: 6, borderRadius: 6, background: '#fff' }}></div>
          <div style={{ width: 28, height: 6, borderRadius: 6, background: '#fff' }}></div>
        </div>
      </button>

      {/* Sidebar */}
      <div style={{
        width: '250px',
        height: '100vh',
        background: '#f8fafc',
        borderRight: '1px solid #e2e8f0',
        padding: '20px 0',
        display: 'flex',
        flexDirection: 'column',
        position: 'fixed',
        left: 0,
        top: 0,
        zIndex: 10,
        transform: isSidebarOpen ? 'translateX(0)' : 'translateX(-100%)',
        transition: 'transform 0.25s ease'
      }}>
        {/* Menu Items */}
        <div style={{ padding: '0 20px' }}>
          <div onClick={() => setActiveMenu('user')} style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '12px 16px',
            marginBottom: '8px',
            borderRadius: '8px',
            cursor: 'pointer',
            color: activeMenu === 'user' ? '#2563eb' : '#475569',
            background: activeMenu === 'user' ? '#e0f2fe' : 'transparent'
          }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
              <circle cx="12" cy="7" r="4"/>
            </svg>
            <span style={{ fontSize: '14px', fontWeight: '500' }}>User</span>
          </div>
          {activeMenu === 'user' && (
            <div style={{ marginLeft: '12px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <button onClick={() => setActiveUserTab('profile')} style={{
                textAlign: 'left',
                padding: '8px 12px',
                borderRadius: '6px',
                border: 'none',
                cursor: 'pointer',
                background: activeUserTab === 'profile' ? '#dbeafe' : 'transparent',
                color: activeUserTab === 'profile' ? '#1d4ed8' : '#475569'
              }}>Profile</button>
              <button onClick={() => setActiveUserTab('password')} style={{
                textAlign: 'left',
                padding: '8px 12px',
                borderRadius: '6px',
                border: 'none',
                cursor: 'pointer',
                background: activeUserTab === 'password' ? '#dbeafe' : 'transparent',
                color: activeUserTab === 'password' ? '#1d4ed8' : '#475569'
              }}>Change password</button>
              <button onClick={() => setActiveUserTab('notifications')} style={{
                textAlign: 'left',
                padding: '8px 12px',
                borderRadius: '6px',
                border: 'none',
                cursor: 'pointer',
                background: activeUserTab === 'notifications' ? '#dbeafe' : 'transparent',
                color: activeUserTab === 'notifications' ? '#1d4ed8' : '#475569'
              }}>Notifications</button>
              <button onClick={() => setActiveUserTab('support')} style={{
                textAlign: 'left',
                padding: '8px 12px',
                borderRadius: '6px',
                border: 'none',
                cursor: 'pointer',
                background: activeUserTab === 'support' ? '#dbeafe' : 'transparent',
                color: activeUserTab === 'support' ? '#1d4ed8' : '#475569'
              }}>Help & Support</button>
              <button onClick={handleLogout} style={{
                textAlign: 'left',
                padding: '8px 12px',
                borderRadius: '6px',
                border: 'none',
                cursor: 'pointer',
                color: '#ef4444'
              }}>Logout</button>
            </div>
          )}
          
          <div onClick={() => setActiveMenu('dashboard')} style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '12px 16px',
            marginBottom: '8px',
            borderRadius: '8px',
            background: activeMenu === 'dashboard' ? '#e0f2fe' : 'transparent',
            cursor: 'pointer',
            color: activeMenu === 'dashboard' ? '#2563eb' : '#475569'
          }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
              <line x1="9" y1="9" x2="9" y2="9"/>
              <line x1="15" y1="9" x2="15" y2="9"/>
              <line x1="9" y1="15" x2="15" y2="15"/>
              <line x1="9" y1="12" x2="15" y2="12"/>
            </svg>
            <span style={{ fontSize: '14px', fontWeight: '600' }}>Dashboard</span>
          </div>
          
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '12px 16px',
            marginBottom: '8px',
            borderRadius: '8px',
            cursor: 'pointer',
            color: '#475569'
          }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14,2 14,8 20,8"/>
              <line x1="16" y1="13" x2="8" y2="13"/>
              <line x1="16" y1="17" x2="8" y2="17"/>
              <polyline points="10,9 9,9 8,9"/>
            </svg>
            <span style={{ fontSize: '14px', fontWeight: '500' }}>Documentation</span>
          </div>
          
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '12px 16px',
            marginBottom: '8px',
            borderRadius: '8px',
            cursor: 'pointer',
            color: '#475569'
          }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/>
              <polyline points="12,6 12,12 16,14"/>
            </svg>
            <span style={{ fontSize: '14px', fontWeight: '500' }}>Office Assignment</span>
          </div>
          
          <div onClick={() => setActiveMenu('settings')} style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '12px 16px',
            marginBottom: '8px',
            borderRadius: '8px',
            cursor: 'pointer',
            color: activeMenu === 'settings' ? '#2563eb' : '#475569',
            background: activeMenu === 'settings' ? '#e0f2fe' : 'transparent'
          }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="3"/>
              <path d="M12 1v6m0 6v6m11-7h-6m-6 0H1"/>
            </svg>
            <span style={{ fontSize: '14px', fontWeight: '500' }}>Settings</span>
          </div>

          {activeMenu === 'settings' && (
            <div style={{ marginLeft: '12px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <button onClick={() => setActiveSettingsTab('profile')} style={{
                textAlign: 'left',
                padding: '8px 12px',
                borderRadius: '6px',
                border: 'none',
                cursor: 'pointer',
                background: activeSettingsTab === 'profile' ? '#dbeafe' : 'transparent',
                color: activeSettingsTab === 'profile' ? '#1d4ed8' : '#475569'
              }}>Profile & preferences</button>
              <button onClick={() => setActiveSettingsTab('notifications')} style={{
                textAlign: 'left',
                padding: '8px 12px',
                borderRadius: '6px',
                border: 'none',
                cursor: 'pointer',
                background: activeSettingsTab === 'notifications' ? '#dbeafe' : 'transparent',
                color: activeSettingsTab === 'notifications' ? '#1d4ed8' : '#475569'
              }}>Notifications & reminders</button>
              <button onClick={() => setActiveSettingsTab('security')} style={{
                textAlign: 'left',
                padding: '8px 12px',
                borderRadius: '6px',
                border: 'none',
                cursor: 'pointer',
                background: activeSettingsTab === 'security' ? '#dbeafe' : 'transparent',
                color: activeSettingsTab === 'security' ? '#1d4ed8' : '#475569'
              }}>Security & privacy</button>
            </div>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div style={{
        flex: 1,
        marginLeft: isSidebarOpen ? '250px' : '0',
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'flex-start', 
        paddingTop: 0,
        paddingBottom: 30
      }}>
        {/* Header with Notification Bell */}
        <div style={{
          width: '100%',
          display: 'flex',
          justifyContent: 'flex-end',
          alignItems: 'center',
          padding: '1.0rem 2rem',
          background: 'linear-gradient(90deg, #1e40af 0%, #3b82f6 50%, #60a5fa 100%)',
          position: 'sticky',
          top: 0,
          zIndex: 5,
          boxShadow: '0 4px 12px rgba(59, 130, 246, 0.15)'
        }}>
          {/* Centered VitalSense Text */}
          <div style={{
            color: '#fff',  
            fontWeight: 800,
            fontSize: '1.5rem',
            textShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
            position: 'absolute',
            left: '50%',
            transform: 'translateX(-50%)'
          }}>
            VitalSense Dashboard
          </div>
          
          {/* Notification Bell */}
          <div style={{
            position: 'relative',
            cursor: 'pointer',
            padding: '6px',
            borderRadius: '40%',
            transition: 'all 0.2s',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(10px)'
          }}
          onMouseEnter={(e) => {
            e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.2)'
            e.target.style.transform = 'scale(1.05)'
          }}
          onMouseLeave={(e) => {
            e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.1)'
            e.target.style.transform = 'scale(1)'
          }}
          >
            <svg 
              width="40" 
              height="40" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2"
              style={{ color: '#fff' }}
            >
              <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/>
              <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>
            </svg>
            
            {/* Notification Badge */}
            <div style={{
              position: 'absolute',
              top: '6px',
              right: '6px',
              width: '10px',
              height: '10px',
              background: '#ef4444',
              borderRadius: '50%',
              border: '2px solid #fff',
              boxShadow: '0 2px 4px rgba(0, 0, 0, 0.2)'
            }}></div>
          </div>
        </div>

        <div style={{
          width: '100%',
          maxWidth: 1200,
          margin: '0 auto',
          padding: '0 12px',
          boxSizing: 'border-box'
        }}>
       
        {activeMenu === 'user' ? (
          <div style={{
            width: '100%',
            maxWidth: 900,
            margin: '2rem auto',
            background: '#fff',
            borderRadius: 12,
            boxShadow: '0 2px 12px rgba(37,99,235,0.08)',
            padding: '1.5rem 1rem'
          }}>
            <h3 style={{ color: '#2563eb', marginBottom: 12 }}>User</h3>
            <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', flexWrap: 'wrap' }}>
              <button onClick={() => setActiveUserTab('profile')} style={{
               padding: '8px 12px', borderRadius: 8, border: '1px solid #e5e7eb', cursor: 'pointer',
                background: activeUserTab === 'profile' ? '#e0f2fe' : '#fff', color: '#2563eb', fontWeight: 600
              }}>Profile</button>
              <button onClick={() => setActiveUserTab('password')} style={{
                padding: '8px 12px', borderRadius: 8, border: '1px solid #e5e7eb', cursor: 'pointer',
                background: activeUserTab === 'password' ? '#e0f2fe' : '#fff', color: '#2563eb', fontWeight: 600
              }}>Change password</button>
              <button onClick={() => setActiveUserTab('notifications')} style={{
                padding: '5px 5px', borderRadius: 8, border: '1px solid #e5e7eb', cursor: 'pointer',
                background: activeUserTab === 'notifications' ? '#e0f2fe' : '#fff', color: '#2563eb', fontWeight: 600
              }}>Notifications</button>
              <button onClick={() => setActiveUserTab('support')} style={{
                padding: '8px 12px', borderRadius: 8, border: '1px solid #e5e7eb', cursor: 'pointer',
                background: activeUserTab === 'support' ? '#e0f2fe' : '#fff', color: '#2563eb', fontWeight: 600
              }}>Help & Support</button>
              <button onClick={handleLogout} style={{
                padding: '8px 12px', borderRadius: 8, border: '1px solid #fecaca', cursor: 'pointer',
                background: '#fff', color: '#ef4444', fontWeight: 600
              }}>Logout</button>
            </div>

            {activeUserTab === 'profile' && (
              <div style={{ textAlign: 'left', color: '#334155' }}>
                <h4 style={{ marginBottom: 20, color: '#0f172a' }}>Profile</h4>
                
                <div style={{ marginBottom: 16 }}>
                  <label style={{ display: 'block', marginBottom: 6, fontWeight: 500, color: '#374151' }}>
                    Name
                  </label>
                  <input
                    type="text"
                    defaultValue="John Doe"
                    style={{
                      width: '80%',
                      padding: '8px',
                      border: '1px solid #d1d5db',
                      borderRadius: 8,
                      fontSize: '14px',
                      outline: 'none',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>

                <div style={{ marginBottom: 16 }}>  
                  <label style={{ display: 'block', marginBottom: 6, fontWeight: 500, color: '#374151' }}>
                    Email
                  </label>
                  <input
                    type="email"
                    defaultValue="johndoe@example.com"
                    style={{
                      width: '100%',
                      padding: '12px',
                      border: '1px solid #d1d5db',
                      borderRadius: 8,
                      fontSize: '14px',
                      outline: 'none',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>

                <div style={{ marginBottom: 20 }}>
                  <label style={{ display: 'block', marginBottom: 6, fontWeight: 500, color: '#374151' }}>
                    Phone number
                  </label>
                  <input
                    type="tel"
                    defaultValue="(123) 456-7890"
                    style={{
                      width: '20%',
                      padding: '12px',
                      border: '1px solid #d1d5db',
                      borderRadius: 8,
                      fontSize: '14px',
                      outline: 'none',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>

                <button
                  style={{
                    background: '#6b7280',
                    color: '#fff',
                    border: 'none',
                    padding: '12px 24px',
                    borderRadius: 8,
                    fontSize: '14px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'background-color 0.2s'
                  }}
                  onMouseEnter={(e) => e.target.style.background = '#4b5563'}
                  onMouseLeave={(e) => e.target.style.background = '#6b7280'}
                >
                  Save
                </button>
              </div>
            )}
            {activeUserTab === 'password' && (
              <div style={{ textAlign: 'left', color: '#334155' }}>
                <h4 style={{ marginBottom: 20, color: '#0f172a' }}>Update Password</h4>
                
                <div style={{ marginBottom: 16 }}>
                  <label style={{ display: 'block', marginBottom: 6, fontWeight: 500, color: '#374151' }}>
                    Current password
                  </label>
                  <div style={{ position: 'relative' }}>
                    <input
                      type="password"
                      style={{
                        width: '100%',
                        padding: '12px 40px 12px 12px',
                        border: '1px solid #d1d5db',
                        borderRadius: 8,
                        fontSize: '14px',
                        outline: 'none',
                        boxSizing: 'border-box'
                      }}
                      placeholder="Enter current password"
                    />
                    <button
                      type="button"
                      style={{
                        position: 'absolute',
                        right: 12,
                        top: '50%',
                        transform: 'translateY(-50%)',
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        color: '#6b7280'
                      }}
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                        <circle cx="12" cy="12" r="3"/>
                      </svg>
                    </button>
                  </div>
                </div>

                <div style={{ marginBottom: 16 }}>
                  <label style={{ display: 'block', marginBottom: 6, fontWeight: 500, color: '#374151' }}>
                    New password
                  </label>
                  <div style={{ position: 'relative' }}>
                    <input
                      type="password"
                      style={{
                        width: '100%',
                        padding: '12px 40px 12px 12px',
                        border: '1px solid #d1d5db',
                        borderRadius: 8,
                        fontSize: '14px',
                        outline: 'none',
                        boxSizing: 'border-box'
                      }}
                      placeholder="Enter new password"
                    />
                    <button
                      type="button"
                      style={{
                        position: 'absolute',
                        right: 12,
                        top: '50%',
                        transform: 'translateY(-50%)',
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        color: '#6b7280'
                      }}
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                        <circle cx="12" cy="12" r="3"/>
                      </svg>
                    </button>
                  </div>
                  <div style={{
                    marginTop: 8,
                    height: 6,
                    background: '#22c55e',
                    borderRadius: 3,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#fff',
                    fontSize: '12px',
                    fontWeight: 600
                  }}>
                    Strong
                  </div>
                </div>

                <div style={{ marginBottom: 20 }}>
                  <label style={{ display: 'block', marginBottom: 6, fontWeight: 500, color: '#374151' }}>
                    Confirm password
                  </label>
                  <div style={{ position: 'relative' }}>
                    <input
                      type="password"
                      style={{
                        width: '100%',
                        padding: '12px 40px 12px 12px',
                        border: '1px solid #d1d5db',
                        borderRadius: 8,
                        fontSize: '14px',
                        outline: 'none',
                        boxSizing: 'border-box'
                      }}
                      placeholder="Confirm new password"
                    />
                    <button
                      type="button"
                      style={{
                        position: 'absolute',
                        right: 12,
                        top: '50%',
                        transform: 'translateY(-50%)',
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        color: '#6b7280'
                      }}
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                        <circle cx="12" cy="12" r="3"/>
                      </svg>
                    </button>
                  </div>
                </div>

                <div style={{ marginBottom: 20 }}>
                  <h5 style={{ marginBottom: 12, color: '#374151', fontWeight: 600 }}>Password must:</h5>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ color: '#22c55e', fontSize: '16px' }}>✓</span>
                      <span style={{ fontSize: '14px' }}>Be at least 12 characters</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ color: '#22c55e', fontSize: '16px' }}>✓</span>
                      <span style={{ fontSize: '14px' }}>Include uppercase and lowercase letters</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ color: '#22c55e', fontSize: '16px' }}>✓</span>
                      <span style={{ fontSize: '14px' }}>Include a number</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ color: '#22c55e', fontSize: '16px' }}>✓</span>
                      <span style={{ fontSize: '14px' }}>Include a symbol</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                     
                      
                      
                
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      
                    </div>
                  </div>
                </div>

                <button
                  style={{
                    background: '#2563eb',
                    color: '#fff',
                    border: 'none',
                    padding: '12px 24px',
                    borderRadius: 8,
                    fontSize: '14px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'background-color 0.2s'
                  }}
                  onMouseEnter={(e) => e.target.style.background = '#1d4ed8'}
                  onMouseLeave={(e) => e.target.style.background = '#2563eb'}
                >
                  Update Password
                </button>
              </div>
            )}
            {activeUserTab === 'notifications' && (
              <div style={{ textAlign: 'left', color: '#334155' }}>
                <h4 style={{ marginBottom: 8, color: '#0f172a' }}>Notifications</h4>
                <ul style={{ margin: 0, paddingLeft: 16 }}>
                  <li>Toggle reminders & alerts</li>
                </ul>
              </div>
            )}
            {activeUserTab === 'support' && (
              <div style={{ textAlign: 'left', color: '#334155' }}>
                <h4 style={{ marginBottom: 24, color: '#0f172a', fontSize: '24px', fontWeight: 'bold' }}>Help & Support</h4>
                
                <div style={{ marginBottom: 32 }}>
                  <h5 style={{ marginBottom: 16, color: '#374151', fontSize: '18px', fontWeight: '600' }}>FAQs / Help Center</h5>
                  
                  <div style={{ position: 'relative', marginBottom: 16 }}>
                    <input
                      type="text"
                      placeholder="Search"
                      style={{
                        width: '100%',
                        padding: '12px 40px 12px 12px',
                        border: '1px solid #d1d5db',
                        borderRadius: 8,
                        fontSize: '14px',
                        outline: 'none',
                        boxSizing: 'border-box'
                      }}
                    />
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      style={{
                        position: 'absolute',
                        right: 12,
                        top: '50%',
                        transform: 'translateY(-50%)',
                        color: '#6b7280'
                      }}
                    >
                      <circle cx="11" cy="11" r="8"/>
                      <path d="m21 21-4.35-4.35"/>
                    </svg>
                  </div>
                  
                  <ul style={{ margin: 0, paddingLeft: 16, listStyle: 'disc' }}>
                  
                  </ul>
                </div>

                <div>
                  <h5 style={{ marginBottom: 16, color: '#374151', fontSize: '18px', fontWeight: '600' }}>Contact Support</h5>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px', border: '1px solid #e5e7eb', borderRadius: 8, cursor: 'pointer' }}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: '#2563eb' }}>
                        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                      </svg>
                      <span style={{ fontSize: '14px', fontWeight: '500' }}>Live Chat</span>
                    </div>
                    
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px', border: '1px solid #e5e7eb', borderRadius: 8, cursor: 'pointer' }}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: '#2563eb' }}>
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                        <polyline points="22,6 12,13 2,6"/>
                      </svg>
                      <span style={{ fontSize: '14px', fontWeight: '500' }}>Email Support</span>
                    </div>
                    
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px', border: '1px solid #e5e7eb', borderRadius: 8, cursor: 'pointer' }}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: '#2563eb' }}>
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                      </svg>
                      <span style={{ fontSize: '14px', fontWeight: '500' }}>Phone Support</span>
                    </div>
                    
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px', border: '1px solid #e5e7eb', borderRadius: 8, cursor: 'pointer' }}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: '#2563eb' }}>
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                        <polyline points="14,2 14,8 20,8"/>
                        <line x1="16" y1="13" x2="8" y2="13"/>
                        <line x1="16" y1="17" x2="8" y2="17"/>
                        <polyline points="10,9 9,9 8,9"/>
                      </svg>
                    
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        ) : activeMenu === 'settings' ? (
          <div style={{
            width: '100%',
            maxWidth: 900,
            margin: '2rem auto',
            background: '#fff',
            borderRadius: 12,
            boxShadow: '0 2px 12px rgba(37,99,235,0.08)',
            padding: '1.5rem 1rem'
          }}>
            <h3 style={{ color: '#2563eb', marginBottom: 12 }}>Settings</h3>
            <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', flexWrap: 'wrap' }}>
              <button onClick={() => setActiveSettingsTab('profile')} style={{
                padding: '8px 12px', borderRadius: 8, border: '1px solid #e5e7eb', cursor: 'pointer',
                background: activeSettingsTab === 'profile' ? '#e0f2fe' : '#fff', color: '#2563eb', fontWeight: 600
              }}>Profile & preferences</button>
              
              <button onClick={() => setActiveSettingsTab('security')} style={{
                padding: '8px 12px', borderRadius: 8, border: '1px solid #e5e7eb', cursor: 'pointer',
                background: activeSettingsTab === 'security' ? '#e0f2fe' : '#fff', color: '#2563eb', fontWeight: 600
              }}>Security & privacy</button>
            </div>

            {activeSettingsTab === 'profile' && (
              <div style={{ textAlign: 'left', color: '#334155' }}>
                <h4 style={{ marginBottom: 12, color: '#0f172a', fontWeight: 700 }}>Profile & Preferences</h4>
                <div style={{ border: '1px solid #e5e7eb', borderRadius: 12, padding: '16px', background: '#fff', display: 'grid', gap: 16 }}>
                  <div>
                    <div style={{ marginBottom: 6, fontWeight: 600 }}>Profile</div>
                    <div style={{ display: 'grid', gap: 8 }}>
                      <input
                        type="text"
                        value={profile.name}
                        onChange={(e) => setProfile(p => ({ ...p, name: e.target.value }))}
                        style={{ width: '100%', padding: '10px 12px', border: '1px solid #d1d5db', borderRadius: 8 }}
                        placeholder="Name"
                      />
                      <input
                        type="email"
                        value={profile.email}
                        onChange={(e) => setProfile(p => ({ ...p, email: e.target.value }))}
                        style={{ width: '100%', padding: '10px 12px', border: '1px solid #d1d5db', borderRadius: 8 }}
                        placeholder="Email"
                      />
                      <input
                        type="tel"
                        value={profile.phone}
                        onChange={(e) => setProfile(p => ({ ...p, phone: e.target.value }))}
                        style={{ width: '100%', padding: '10px 12px', border: '1px solid #d1d5db', borderRadius: 8 }}
                        placeholder="Phone"
                      />
                    </div>
                  </div>

                  <div>
                    <div style={{ marginBottom: 6, fontWeight: 600 }}>Units</div>
                    <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
                      <label style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <input type="radio" name="units" checked={units === 'metric'} onChange={() => setUnits('metric')} />
                        Metric
                      </label>
                      <label style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <input type="radio" name="units" checked={units === 'imperial'} onChange={() => setUnits('imperial')} />
                        Imperial
                      </label>
                    </div>
                  </div>

                  <div>
                    <div style={{ marginBottom: 6, fontWeight: 600 }}>Date & Time</div>
                    <div style={{ display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
                      <label style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <input type="radio" name="dt" checked={dateTimeFormat === 'mdy_12'} onChange={() => setDateTimeFormat('mdy_12')} />
                        MM/DD/YYYY, 12-hour
                      </label>
                      <label style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <input type="radio" name="dt" checked={dateTimeFormat === 'dmy_24'} onChange={() => setDateTimeFormat('dmy_24')} />
                        DD/MM/YYYY, 24-hour
                      </label>
                    </div>
                  </div>

                  <div>
                    <div style={{ marginBottom: 6, fontWeight: 600 }}>Theme</div>
                    <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
                      <label style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <input type="radio" name="theme" checked={themePref === 'light'} onChange={() => setThemePref('light')} />
                        Light
                      </label>
                      <label style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <input type="radio" name="theme" checked={themePref === 'dark'} onChange={() => setThemePref('dark')} />
                        Dark
                      </label>
                      <label style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <input type="radio" name="theme" checked={themePref === 'system'} onChange={() => setThemePref('system')} />
                        System
                      </label>
                    </div>
                  </div>

                  <div>
                    <button
                      style={{
                        background: '#2563eb', color: '#fff', border: 'none', padding: '10px 16px', borderRadius: 8,
                        fontWeight: 700, cursor: 'pointer'
                      }}
                      onClick={() => alert('Preferences saved')}
                    >
                      Save Preferences
                    </button>
                  </div>
                </div>
              </div>
            )}
            
            {activeSettingsTab === 'security' && (
              <div style={{ textAlign: 'left', color: '#334155' }}>
                <h4 style={{ marginBottom: 16, color: '#0f172a', fontSize: '24px', fontWeight: 800 }}>Security</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  <div style={{ border: '1px solid #e5e7eb', borderRadius: 12, padding: '16px', background: '#fff' }}>
                    <div style={{ fontSize: '22px', fontWeight: 700, color: '#0f172a', marginBottom: 8 }}>Account Activity Log</div>
                    <div style={{ fontSize: '16px', color: '#64748b' }}>View recent logins, devices, and activity.</div>
                  </div>
                  <div style={{ border: '1px solid #e5e7eb', borderRadius: 12, padding: '16px', background: '#fff' }}>
                    <div style={{ fontSize: '22px', fontWeight: 700, color: '#0f172a', marginBottom: 8 }}>Blocked Users / Contacts</div>
                    <div style={{ fontSize: '16px', color: '#64748b' }}>Manage blocked accounts and contacts.</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        ) : (
        <>
        
        {/* User Log Table */}
        <div
          style={{
            width: '80%',
            maxWidth: 800,
            margin: '2.5rem auto 0',
            background: '#fff',
            borderRadius: 10,
            boxShadow: '0 2px 12px rgba(37,99,235,0.08)',
            padding: '1.5rem 1rem'
          }}
        >
          <h3 style={{ color: '#2563eb', marginBottom: 18 }}>User Log</h3>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '1rem' }}>
            <thead>
              <tr style={{ background: '#f1f5f9', color: '#2563eb' }}>
                <th style={{ padding: '0.75rem', borderBottom: '1px solid #e5e7eb', textAlign: 'center' }}>User</th>
                <th style={{ padding: '0.75rem', borderBottom: '1px solid #e5e7eb', textAlign: 'center' }}>Time & Date</th>
                <th style={{ padding: '0.75rem', borderBottom: '1px solid #e5e7eb', textAlign: 'center' }}>Total Vitals Logged</th>
                <th style={{ padding: '0.75rem', borderBottom: '1px solid #e5e7eb', textAlign: 'center' }}>Vitals Breakdown</th>
              </tr>
            </thead>
            <tbody>
              {userLogs.map(log => (
                <tr key={log.id} style={{ borderBottom: '1px solid #e5e7eb' }}>
                  <td style={{ padding: '0.75rem', verticalAlign: 'top', fontWeight: 600, color: '#2563eb' }}>
                    <span style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 8
                    }}>
                      <span style={{  
                        display: 'inline-block',
                        width: 28,
                        height: 28,
                        borderRadius: '50%',
                        background: '#e0e7ff',
                        color: '#2563eb',
                        fontWeight: 700,
                        fontSize: '1.1rem',
                        textAlign: 'center',
                        lineHeight: '28px'
                      }}>
                        {log.username[0] ? log.username[0].toUpperCase() : 'U'}
                      </span>
                      {log.username}
                    </span>
                  </td>
                  <td style={{ padding: '0.75rem', verticalAlign: 'top', color: '#64748b' }}>
                    {log.datetime}
                  </td>
                  <td style={{ padding: '0.75rem', verticalAlign: 'top', color: '#22c55e', fontWeight: 600 }}>
                    {log.totalVitals}
                  </td>
                  <td style={{ padding: '0.75rem', verticalAlign: 'top' }}>
                    <ul style={{ margin: 0, paddingLeft: 18 }}>
                      {Object.entries(log.vitals).map(([k, v]) => (
                        <li key={k} style={{ color: '#2563eb', marginBottom: 2 }}>
                          <span style={{ fontWeight: 500 }}>{k}:</span> <span style={{ color: '#64748b' }}>{v}</span>
                        </li>
                      ))}
                    </ul>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>


        {/* Charts Container - Side by Side */}
        <div
          style={{
            width: '100%',
            maxWidth: 1200,
            margin: '4rem auto 0',
            display: 'flex',
            gap: '2rem',
            justifyContent: 'center',
            flexWrap: 'wrap'
          }}
        >
          {/* Line Chart Section */}
          <div
            style={{
              width: '100%',
              maxWidth: 640,
              background: '#fff',
              borderRadius: 12,
              boxShadow: '0 2px 12px rgba(37,99,235,0.08)',
              padding: '1.5rem 1rem'
            }}
          >
            <h3 style={{ color: '#2563eb', marginBottom: 30, fontSize: '1.2rem', fontWeight: 600 }}>Heart Rate Trend (Last 7 Days)</h3>
            <ResponsiveContainer width="90%" height={200}>
              <LineChart data={lineData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis domain={[65, 80]} />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="HeartRate" stroke="#22c55e" strokeWidth={3} dot={{ r: 5 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Pie Chart Section */}
          <div
            style={{
              width: '100%',
              maxWidth: 300,
              background: '#fff',
              borderRadius: 12,
              boxShadow: '0 2px 12px rgba(37,99,235,0.08)',
              padding: '1.5rem 1rem'
            }}
          >
            <h3 style={{ color: '#2563eb', marginBottom: 12 }}>Health Metrics Distribution</h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  label
              >
                {pieData.map((entry, idx) => (
                  <Cell key={`cell-${idx}`} fill={COLORS[idx % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* User Log Tracker */}
      <div
        style={{
          width: '100%',
          maxWidth: 1000,
          margin: '3rem auto 0',
          background: '#fff',
          borderRadius: 12,
          boxShadow: '0 2px 12px rgba(37,99,235,0.08)',
          padding: '1.5rem 1rem'
        }}
      >
        <h3 style={{ color: '#2563eb', marginBottom: 20, textAlign: 'center' }}>User Log Tracker</h3>
        
        {/* Tracker Grid */}
        <div style={{
          background: '#000',
          borderRadius: 8,
          padding: '20px',
          position: 'relative',
          overflow: 'hidden'
        }}>
          {/* Semi-transparent "Tracker" text overlay */} 
          <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            fontSize: '48px',
            fontWeight: 'bold',
            color: 'rgba(255, 255, 255, 0.1)',
            zIndex: 1,
            pointerEvents: 'none'
          }}>
            Tracker
          </div>

          {/* Yellow border lines */}
          <div style={{
            position: 'absolute',
            left: 0,
            top: 0,
            bottom: 0,
            width: '2px',
            background: '#fbbf24',
            zIndex: 2
          }}></div>
          <div style={{
            position: 'absolute',
            right: 0,
            top: 0,
            bottom: 0,
            width: '2px',
            background: '#fbbf24',
            zIndex: 2
          }}></div>

          {/* Grid Container */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '60px repeat(12, 1fr)',
            gridTemplateRows: '40px repeat(3, 1fr)',
            gap: '2px',
            position: 'relative',
            zIndex: 3
          }}>
            
            {/* Empty top-left cell */}
            <div style={{
              background: '#374151',
              borderRadius: '4px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              fontSize: '12px',
              fontWeight: 'bold'
            }}></div>

            {/* Month headers */}
            {['Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan'].map((month, index) => (
              <div key={month} style={{
                background: '#374151',
                borderRadius: '4px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fff',
                fontSize: '12px',
                fontWeight: 'bold',
                padding: '8px 4px'
              }}>
                {month}
              </div>
            ))}

            {/* Day labels and activity cells */}
            {['Mon', 'Wed', 'Fri'].map((day, dayIndex) => (
              <React.Fragment key={day}>
                {/* Day label */}
                <div style={{
                  background: '#374151',
                  borderRadius: '4px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#fff',
                  fontSize: '12px',
                  fontWeight: 'bold',
                  padding: '8px 4px'
                }}>
                  {day}
                </div>

                {/* Activity cells for each month */}
                {Array.from({ length: 12 }, (_, monthIndex) => {
                  // Define activity data based on the image description
                  const activityData = {
                    0: { // Feb
                      0: null, 2: null, 4: null
                    },
                    1: { // Mar
                      0: null, 2: null, 4: null
                    },
                    2: { // Apr
                      0: 'light', 2: 'light', 4: null
                    },
                    3: { // May
                      0: null, 2: null, 4: null
                    },
                    4: { // Jun
                      0: 'dark', 2: 'dark', 4: null
                    },
                    5: { // Jul
                      0: 'dark', 2: 'dark', 4: null
                    },
                    6: { // Aug
                      0: 'light', 2: 'light', 4: null
                    },
                    7: { // Sep
                      0: 'light', 2: 'light', 4: null
                    },
                    8: { // Oct
                      0: 'light', 2: 'light', 4: null
                    },
                    9: { // Nov
                      0: null, 2: null, 4: null
                    },
                    10: { // Dec
                      0: 'dark', 2: null, 4: null
                    },
                    11: { // Jan
                      0: null, 2: 'dark', 4: null
                    }
                  };

                  const activity = activityData[monthIndex]?.[dayIndex * 2] || null;
                  
                  return (
                    <div key={`${day}-${monthIndex}`} style={{
                      background: activity === 'light' ? '#86efac' : 
                                activity === 'dark' ? '#22c55e' : '#fff',
                      borderRadius: '4px',
                      minHeight: '30px',
                      border: '1px solid #e5e7eb'
                    }}></div>
                  );
                })}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Legend */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '20px',
          marginTop: '20px',
          flexWrap: 'wrap'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{
              width: '16px',
              height: '16px',
              background: '#fff',
              border: '1px solid #e5e7eb',
              borderRadius: '2px'
            }}></div>
            <span style={{ fontSize: '14px', color: '#64748b' }}>No Activity</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{
              width: '16px',
              height: '16px',
              background: '#86efac',
              borderRadius: '2px'
            }}></div>
            <span style={{ fontSize: '14px', color: '#64748b' }}>Light Activity</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{
              width: '16px',
              height: '16px',
              background: '#22c55e',
              borderRadius: '2px'
            }}></div>
            <span style={{ fontSize: '14px', color: '#64748b' }}>High Activity</span>
          </div>
        </div>
      </div>
        </>
        )}
        </div>
      </div>
    </div>
  )
}

export default Dashboard
