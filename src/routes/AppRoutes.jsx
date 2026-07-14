import { Routes, Route } from 'react-router-dom'

import MainLayout from '../layouts/MainLayout'
import DashboardLayout from '../layouts/DashboardLayout'
import AdminLayout from '../layouts/AdminLayout'
import ProtectedRoute from '../components/ProtectedRoute'
import AdminRoute from '../components/AdminRoute'

import Landing from '../pages/Landing'
import Login from '../pages/Login'
import Register from '../pages/Register'
import ForgotPassword from '../pages/ForgotPassword'
import ResetPassword from '../pages/ResetPassword'

import Dashboard from '../pages/Dashboard'
import Courses from '../pages/Courses'
import CourseDetail from '../pages/CourseDetail'
import Lesson from '../pages/Lesson'
import Exam from '../pages/Exam'
import ExamResults from '../pages/ExamResults'
import Profile from '../pages/Profile'
import Ranking from '../pages/Ranking'
import GrammarCourse from '../pages/GrammarCourse'
import MyClasses from '../pages/MyClasses'


import AdminDashboard from '../pages/admin/AdminDashboard'
import AdminCourses from '../pages/admin/AdminCourses'
import AdminLessons from '../pages/admin/AdminLessons'
import AdminQuestions from '../pages/admin/AdminQuestions'
import AdminUsers from '../pages/admin/AdminUsers'
import AdminResults from '../pages/admin/AdminResults'
import AdminClasses from '../pages/admin/AdminClasses'
import AdminClassDetail from '../pages/admin/AdminClassDetail'

import NotFound from '../pages/NotFound'

// Definición centralizada de todas las rutas de la aplicación
export default function AppRoutes() {
  return (
    <Routes>
      {/* Rutas públicas */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/cursos" element={<Courses />} />
        <Route path="/cursos/:id" element={<CourseDetail />} />

        {/* Cursos de Gramática (sin Supabase; contenido por páginas) */}
        <Route path="/gramatica/basic" element={<GrammarCourse />} />
        <Route path="/gramatica/intermediate" element={<GrammarCourse />} />
        <Route path="/gramatica/advanced" element={<GrammarCourse />} />
      </Route>


      {/* Rutas privadas (requieren sesión) */}
      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/leccion/:id" element={<Lesson />} />
          <Route path="/examen/:id" element={<Exam />} />
          <Route path="/examen/:id/resultados" element={<ExamResults />} />
          <Route path="/perfil" element={<Profile />} />
          <Route path="/ranking" element={<Ranking />} />
          <Route path="/clases" element={<MyClasses />} />
        </Route>
      </Route>

      {/* Rutas de administrador */}
      <Route element={<AdminRoute />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="cursos" element={<AdminCourses />} />
          <Route path="lecciones" element={<AdminLessons />} />
          <Route path="preguntas" element={<AdminQuestions />} />
          <Route path="usuarios" element={<AdminUsers />} />
          <Route path="resultados" element={<AdminResults />} />
          <Route path="clases" element={<AdminClasses />} />
          <Route path="clases/:id" element={<AdminClassDetail />} />
        </Route>
      </Route>

      {/* 404 */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
