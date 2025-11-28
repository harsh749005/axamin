import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../../Components/Header/Header";
import Footer from "../../Components/Footer/Footer";
import { useAuth } from "../../contexts/AuthContext";
import { 
  Calendar, 
  Stethoscope, 
  FileText, 
  MessageSquare, 
  Settings,
  User,
  BarChart3,
  Clock,
  CheckCircle,
  AlertCircle
} from "lucide-react";
import AnimatedContent from "../../Components/ReactBits/AnimateContent/AnimatedContent";

const Dashboard = () => {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [recentActivity, setRecentActivity] = useState([]);
  const [upcomingAppointments, setUpcomingAppointments] = useState([]);

  useEffect(() => {
    // Simulate fetching recent activity
    const mockActivity = [
      {
        id: 1,
        type: "diagnosis",
        title: "Skin Lesion Analysis Completed",
        time: "2 hours ago",
        status: "completed"
      },
      {
        id: 2,
        type: "message",
        title: "New message from Dr. Smith",
        time: "1 day ago",
        status: "unread"
      },
      {
        id: 3,
        type: "report",
        title: "Cardiac Report Generated",
        time: "2 days ago",
        status: "completed"
      }
    ];
    
    // Simulate fetching upcoming appointments
    const mockAppointments = [
      {
        id: 1,
        title: "Follow-up Consultation",
        doctor: "Dr. Jane Wilson",
        time: "Tomorrow, 10:30 AM",
        type: "Video Call"
      },
      {
        id: 2,
        title: "Lab Results Review",
        doctor: "Dr. Michael Chen",
        time: "Dec 15, 2:00 PM",
        type: "In-person"
      }
    ];
    
    setRecentActivity(mockActivity);
    setUpcomingAppointments(mockAppointments);
  }, []);

  const quickActions = [
    {
      icon: <Stethoscope className="w-6 h-6" />,
      title: "New Diagnosis",
      description: "Start a new AI diagnosis",
      path: "/chats",
      color: "bg-blue-100 text-blue-600"
    },
    {
      icon: <FileText className="w-6 h-6" />,
      title: "My Reports",
      description: "View all diagnostic reports",
      path: "/reports",
      color: "bg-green-100 text-green-600"
    },
    {
      icon: <Calendar className="w-6 h-6" />,
      title: "Appointments",
      description: "Manage your appointments",
      path: "/appointments",
      color: "bg-purple-100 text-purple-600"
    },
    {
      icon: <User className="w-6 h-6" />,
      title: "Profile",
      description: "Update your profile information",
      path: "/profile",
      color: "bg-orange-100 text-orange-600"
    }
  ];

  const stats = [
    { name: "Total Diagnoses", value: "24", change: "+2 this month", icon: <BarChart3 className="w-5 h-5" /> },
    { name: "Active Cases", value: "3", change: "2 requiring attention", icon: <AlertCircle className="w-5 h-5" /> },
    { name: "Completed", value: "21", change: "92% completion rate", icon: <CheckCircle className="w-5 h-5" /> },
    { name: "Avg. Response Time", value: "2.4h", change: "-0.3h from last month", icon: <Clock className="w-5 h-5" /> }
  ];

  if (!currentUser) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Please sign in to access your dashboard</h2>
          <button
            onClick={() => navigate("/signin")}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            Sign In
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <Header />
      <main className="pt-28 pb-16 bg-gray-50 min-h-screen">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          {/* Welcome Section */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
              Welcome back, {currentUser.displayName || currentUser.email?.split('@')[0] || 'User'}
            </h1>
            <p className="text-gray-600 mt-2">
              Here's what's happening with your health today
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => (
              <AnimatedContent
                key={index}
                delay={0.1 * index}
                distance={50}
                direction="vertical"
                initialOpacity={0}
                animateOpacity={true}
              >
                <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                      <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                    </div>
                    <div className={`p-3 rounded-lg ${stat.change.includes('completion') ? 'bg-green-100 text-green-600' : 'bg-blue-100 text-blue-600'}`}>
                      {stat.icon}
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 mt-3">{stat.change}</p>
                </div>
              </AnimatedContent>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Quick Actions and Recent Activity */}
            <div className="lg:col-span-2 space-y-8">
              {/* Quick Actions */}
              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <h2 className="text-xl font-bold text-gray-900 mb-6">Quick Actions</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {quickActions.map((action, index) => (
                    <AnimatedContent
                      key={index}
                      delay={0.1 * index}
                      distance={30}
                      direction="vertical"
                      initialOpacity={0}
                      animateOpacity={true}
                    >
                      <button
                        onClick={() => navigate(action.path)}
                        className="flex items-start gap-4 p-4 rounded-lg border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-all text-left w-full"
                      >
                        <div className={`p-3 rounded-lg ${action.color}`}>
                          {action.icon}
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900">{action.title}</h3>
                          <p className="text-sm text-gray-600 mt-1">{action.description}</p>
                        </div>
                      </button>
                    </AnimatedContent>
                  ))}
                </div>
              </div>

              {/* Recent Activity */}
              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-gray-900">Recent Activity</h2>
                  <button 
                    onClick={() => navigate('/activity')}
                    className="text-sm font-medium text-blue-600 hover:text-blue-800"
                  >
                    View all
                  </button>
                </div>
                <div className="space-y-4">
                  {recentActivity.map((activity) => (
                    <div key={activity.id} className="flex items-start gap-4 pb-4 border-b border-gray-100 last:border-0 last:pb-0">
                      <div className={`p-2 rounded-full ${activity.status === 'completed' ? 'bg-green-100 text-green-600' : 'bg-blue-100 text-blue-600'}`}>
                        {activity.type === 'diagnosis' && <Stethoscope className="w-4 h-4" />}
                        {activity.type === 'message' && <MessageSquare className="w-4 h-4" />}
                        {activity.type === 'report' && <FileText className="w-4 h-4" />}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-medium text-gray-900">{activity.title}</h3>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-sm text-gray-500">{activity.time}</span>
                          {activity.status === 'unread' && (
                            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                              New
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column - Upcoming Appointments and Health Tips */}
            <div className="space-y-8">
              {/* Upcoming Appointments */}
              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-gray-900">Upcoming Appointments</h2>
                  <button 
                    onClick={() => navigate('/appointments')}
                    className="text-sm font-medium text-blue-600 hover:text-blue-800"
                  >
                    View all
                  </button>
                </div>
                <div className="space-y-4">
                  {upcomingAppointments.map((appointment) => (
                    <div key={appointment.id} className="p-4 rounded-lg border border-gray-200 hover:border-blue-300 transition-colors">
                      <h3 className="font-semibold text-gray-900">{appointment.title}</h3>
                      <p className="text-sm text-gray-600 mt-1">{appointment.doctor}</p>
                      <div className="flex items-center justify-between mt-3">
                        <span className="text-sm font-medium text-gray-900">{appointment.time}</span>
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                          {appointment.type}
                        </span>
                      </div>
                    </div>
                  ))}
                  {upcomingAppointments.length === 0 && (
                    <p className="text-gray-500 text-center py-4">No upcoming appointments</p>
                  )}
                </div>
              </div>

              {/* Health Tips */}
              <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl shadow-sm p-6 text-white">
                <h2 className="text-xl font-bold mb-4">Health Tip of the Day</h2>
                <p className="mb-4">
                  Stay hydrated! Drinking enough water helps maintain bodily functions, supports skin health, and aids in detoxification.
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm opacity-90">Daily Health Tips</span>
                  <button className="text-sm font-medium underline hover:no-underline">
                    View more
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default Dashboard;